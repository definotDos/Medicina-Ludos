import { useCallback, useEffect, useState } from 'react';

const TIMEOUT_MS = 12000;
const CHECKING = { state: 'checking' };

async function getJson(path) {
  const response = await fetch(path, { cache: 'no-store', signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!response.ok) throw new Error(`${path} returned ${response.status}`);
  return response.json();
}

async function checkSystem() {
  let api;
  let keysConfigured;
  try {
    const started = performance.now();
    const health = await getJson('/api/health');
    api = { state: 'ok', latencyMs: Math.round(performance.now() - started) };
    keysConfigured = Boolean(health.supabaseConfigured);
  } catch {
    // Without the API there is no way to ask about the database.
    return { api: { state: 'down' }, database: { state: 'unknown' }, keysConfigured: null };
  }

  try {
    const { connected, latencyMs, reason } = await getJson('/api/health/database');
    return { api, database: { state: connected ? 'ok' : 'down', latencyMs, reason }, keysConfigured };
  } catch {
    return { api, database: { state: 'unknown' }, keysConfigured };
  }
}

/* Live state of the API server and the database. `keysConfigured` is null while unknown. */
export default function useSystemStatus() {
  const [status, setStatus] = useState({ api: CHECKING, database: CHECKING, keysConfigured: null });

  useEffect(() => {
    let active = true;
    checkSystem().then((result) => { if (active) setStatus(result); });
    return () => { active = false; };
  }, []);

  const recheck = useCallback(async () => {
    setStatus((current) => ({ ...current, api: CHECKING, database: CHECKING }));
    setStatus(await checkSystem());
  }, []);

  return { ...status, checking: status.api.state === 'checking', recheck };
}
