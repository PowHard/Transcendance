import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Profile from "./pages/profile/Profile"
import Home from "./components/home/Home"
import PrivacyPolicy from "./pages/legal/PrivacyPolicy"
import TermsOfService from "./pages/legal/TermsOfService"
import GamePage from "./pages/game/GamePage";
import GameMenuPage from "./pages/game/GameMenuPage";
import { logoutRedirect } from "./pages/profile/hooks/logoutRedirect";

const AppRoutes: React.FC = () => {
  logoutRedirect();
  return (
    <Routes>
      <Route path="/" element={<Home />} /> 
      <Route path="/profile" element={<Profile />} />
      <Route path="/game/menu" element={<GameMenuPage />} />
      <Route path="/game/play" element={<GamePage />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/terms-of-service" element={<TermsOfService />} />
      </Routes>
  );
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
};

export default App;


//Route path is to set the URL path in the browser