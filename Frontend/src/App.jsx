import { Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout.jsx';
import LandingPage from './pages/LandingPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import ScenarioSelection from './pages/ScenarioSelection.jsx';
import SimulationGame from './pages/SimulationGame.jsx';
import ResultsPage from './pages/ResultsPage.jsx';
import {
  AdminDashboard, AdminLayout, AdminPlaceholder, AdminSettings, AdminSystem, Dashboard, SignupPage,
  ScenarioRecord, ScenarioReview, ValidatorDashboard, ValidatorHistory, ValidatorLayout, ValidatorProfile, ValidatorQueue, ValidatorSettings,
  preloadPages,
} from './pages/lazyPages.js';
import LoginProvider from './components/login/LoginProvider.jsx';
import LogoutProvider from './components/logout/LogoutProvider.jsx';
import CursorFX from './components/cursor/CursorFX.jsx';

export default function App() {
  // Once the first page is showing, fetch the others.
  useEffect(() => {
    const timer = setTimeout(preloadPages, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <BrowserRouter>
      <CursorFX />
      <LoginProvider>
        <LogoutProvider>
          <Suspense fallback={null}>
            <Routes>
              {/* TODO: restrict to admin accounts once the login returns a role. */}
              <Route path="admin" element={<AdminLayout />}>
                <Route index element={<AdminDashboard />} />
                <Route path="users" element={<AdminPlaceholder title="Users Management" />} />
                <Route path="content" element={<AdminPlaceholder title="Content Management" />} />
                <Route path="system" element={<AdminSystem />} />
                <Route path="settings" element={<AdminSettings />} />
                <Route path="reports" element={<AdminPlaceholder title="Reports" />} />
              </Route>
              {/* TODO: restrict to validator accounts once the login returns a role. */}
              <Route path="validator" element={<ValidatorLayout />}>
                <Route index element={<ValidatorDashboard />} />
                <Route path="queue" element={<ValidatorQueue />} />
                <Route path="queue/:scenarioId" element={<ScenarioReview />} />
                <Route path="profile" element={<ValidatorProfile />} />
                <Route path="settings" element={<ValidatorSettings />} />
                <Route path="history" element={<ValidatorHistory />} />
                <Route path="history/:scenarioId" element={<ScenarioRecord />} />
              </Route>
              <Route element={<MainLayout />}>
                <Route index element={<LandingPage />} />
                <Route path="about" element={<AboutPage />} />
                <Route path="login" element={<LoginPage />} />
                <Route path="signup" element={<SignupPage />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="scenarios" element={<ScenarioSelection />} />
                <Route path="simulation/:scenarioId" element={<SimulationGame />} />
                <Route path="results" element={<ResultsPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
                <Route path="LandingPage" element={<LandingPage />} />
              </Route>
            </Routes>
          </Suspense>
        </LogoutProvider>
      </LoginProvider>
    </BrowserRouter>
  );
}
