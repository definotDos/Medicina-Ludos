import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout.jsx';
import LandingPage from './pages/LandingPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignupPage from './pages/SignupPage.jsx';
import Dashboard from './pages/Dashboard.jsx';
import ScenarioSelection from './pages/ScenarioSelection.jsx';
import SimulationGame from './pages/SimulationGame.jsx';
import ResultsPage from './pages/ResultsPage.jsx';
import CursorFX from './components/cursor/CursorFX.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <CursorFX />
      <Routes>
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
    </BrowserRouter>
  );
}
