import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';

export default function MainLayout() {
  const pathname = useLocation().pathname;
  // The landing and About Us pages share the landing look, header and footer.
  const isLanding = pathname === '/' || pathname === '/about';
  const isScenario = pathname.startsWith('/simulation/');
  const isLogin = pathname === '/login';
  const isSignup = pathname === '/signup';
  if (isLogin) return <main className="login-shell"><Outlet /></main>;
  // Sign up has longer forms, so its shell scrolls instead of locking to the screen height.
  if (isSignup) return <main className="signup-shell"><Outlet /></main>;
  // The student dashboard and scenario list draw their own header, so they skip the shared navbar and footer.
  if (pathname === '/dashboard' || pathname.replace(/\/+$/, '') === '/scenarios') return <main className="sd-shell"><Outlet /></main>;
  return <main className={isLanding ? 'landing-shell' : isScenario ? 'sim-shell' : 'relative min-h-screen overflow-hidden bg-[#f7f8f5] text-slate-800'}>
    {!isLanding && !isScenario && <div aria-hidden="true" className="pointer-events-none fixed inset-0 opacity-30" style={{ backgroundImage: 'linear-gradient(#b8c9c2 1px, transparent 1px), linear-gradient(90deg, #b8c9c2 1px, transparent 1px)', backgroundSize: '40px 40px' }} />}
    {!isLanding && !isScenario && <Navbar />}
    <Outlet />
    {!isLanding && !isScenario && <footer className="relative z-10 border-t border-slate-200/70 px-8 py-6 text-center text-xs text-slate-400">MEDICINA LUDUS © 2026 · Interactive Nursing Education</footer>}
  </main>;
}
