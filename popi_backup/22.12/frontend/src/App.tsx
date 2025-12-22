import React from "react";
import "./App.css";
import FloatingBackground from "./pages/FloatingBackground";
import TopBar from "./pages/TopBar";

const App: React.FC = () => {
  return (
    <div>
      <TopBar />
      <FloatingBackground />
      {/* other content */}
    </div>
  );
};

export default App;
