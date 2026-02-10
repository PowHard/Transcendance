import React from "react";
import "../../css/landpage/App.css";
import "../../css/landpage/background.css";
import "../../css/landpage/textboxWelcome.css";

const ContentLandpage: React.FC = () => {
  return (
      <div className="text-box">
      <p>
        Welcome to transcendence, a modern, full-stack web platform built around a real-time 1v1 multiplayer Pong experience.
      </p>

      <p>
        Play, compete in real time, and explore a platform designed with performance, security, and collaboration in mind.
      </p>

      <p>
        Developed as part of the 42 curriculum, this project combines a responsive frontend, a backend API, and a structured database architecture.
      </p>

      <p>
        Create your profile, authenticate securely, and dive into an arcade-style experience that blends classic gameplay with modern web technologies.
      </p>
    </div>
  );
};

export default ContentLandpage;