import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Profile from "./pages/profile/Profile"
import Home from "./components/home/Home"


const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} /> 
        <Route path="/profile" element={<Profile />} />
        {/* <Route path="/game" element={<Game />} /> */}
      </Routes>
    </BrowserRouter>
  );
};

export default App;


//Route path is to set the URL path in the browser