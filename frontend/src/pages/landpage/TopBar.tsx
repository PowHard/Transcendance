import React, { useState, useEffect } from "react";
import "../../css/landpage/topBar.css";
import AuthModal from "./auth/AuthModal";

const TopBar: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const [showAuth, setShowAuth] = useState({ open: false, mode: "signup" as "signup" | "login" });

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // opacity scroll
  const initialOpacity = 0.2;
  const maxOpacity = 1;
  const opacity = Math.min(scrollY / 150, 1) * (maxOpacity - initialOpacity) + initialOpacity;
  const topBarColor = `rgba(76, 110, 245, ${opacity})`;

  return (
    <>
      <div className="top-bar" style={{ backgroundColor: topBarColor }}>
        <div className="logo">
          {"Pong Club".split("").map((char, i) => (
            <span key={i}>{char}</span>
          ))}
        </div>
        <div className="buttons">
          <button
            className="auth-button"
            onClick={() => setShowAuth({ open: true, mode: "login" })}
          >
            Login
          </button>
          <button
            className="auth-button"
            onClick={() => setShowAuth({ open: true, mode: "signup" })}
          >
            Signup
          </button>
        </div>
      </div>

      {showAuth.open && (
        <AuthModal
          mode={showAuth.mode}
          onClose={() => setShowAuth({ open: false, mode: "signup" })}
        />
      )}
    </>
  );
};

export default TopBar;

