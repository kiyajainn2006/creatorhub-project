import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import BrandExplorer from "./pages/BrandExplorer";
import CollaborationDashboard from "./pages/CollaborationDashboard";
import CampaignCalendar from "./pages/CampaignCalendar";
import AnalyticsDashboard from "./pages/AnalyticsDashboard";
import CafeExplorer from "./pages/CafeExplorer";
import OutfitInspiration from "./pages/OutfitInspiration";
import AICaptionGenerator from "./pages/AICaptionGenerator";
import AIBrandEmailGenerator from "./pages/AIBrandEmailGenerator";
import ResumePortfolio from "./pages/ResumePortfolio";
import AdminPanel from "./pages/AdminPanel";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          <Route path="/dashboard" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/brands" element={<ProtectedRoute roles={["brand"]}><BrandExplorer /></ProtectedRoute>} />
          <Route path="/collaborations" element={<ProtectedRoute><CollaborationDashboard /></ProtectedRoute>} />
          <Route path="/calendar" element={<ProtectedRoute><CampaignCalendar /></ProtectedRoute>} />
          <Route path="/analytics" element={<ProtectedRoute><AnalyticsDashboard /></ProtectedRoute>} />
          <Route path="/cafes" element={<ProtectedRoute><CafeExplorer /></ProtectedRoute>} />
          <Route path="/outfits" element={<ProtectedRoute><OutfitInspiration /></ProtectedRoute>} />
          <Route path="/ai/caption" element={<ProtectedRoute><AICaptionGenerator /></ProtectedRoute>} />
          <Route path="/ai/email" element={<ProtectedRoute><AIBrandEmailGenerator /></ProtectedRoute>} />
          <Route path="/portfolio" element={<ProtectedRoute><ResumePortfolio /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute roles={["admin"]}><AdminPanel /></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
