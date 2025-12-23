import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../../css/profile/profileBackground.css";
import "../../css/profile/profile.css";
import ProfileBackground from "./ProfileBackground";

import Box1 from "./Box1";
import Box2 from "./Box2";
import Box3 from "./Box3";

declare const p5: any; // p5.js global

const Profile: React.FC = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
      if (!localStorage.getItem("user")) {
        navigate("/");
      }
    }, [navigate]);

    const handleLogout = () => {
    localStorage.removeItem("user"); // ή όποιο token χρησιμοποιείς
    window.location.href = "/";       // redirect στο landing page
  };

    return (
    <div id="profile">
      <ProfileBackground />
      <div className="profile-content">
        <h1 className="game-title">Pong Club</h1>
          {/* Logout button */}
          <button className="logout-button logout-top-right" onClick={handleLogout}>
            Log Out
          </button>
            <div className="boxes-container">
              <Box1 />
              <Box2 />
              <Box3 />
          </div>
        <p>Pong Club 42 | Transcendence</p>
      </div>
    </div>
  );
};

export default Profile;
