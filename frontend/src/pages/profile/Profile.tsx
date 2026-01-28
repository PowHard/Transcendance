import { useEffect, useState } from "react";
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
  const [isOnline, setIsOnline] = useState(true); // global online status
  
  useEffect(() => {
      if (!localStorage.getItem("user")) {
        // navigate("/");
        window.location.href = "/";
      }
    }, [navigate]);

  const handleLogout = async () => {
    const token = localStorage.getItem("token");
    if (token) {
      await fetch("/api/auth/logout", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
    }

    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setIsOnline(false);
    // navigate("/");
    window.location.href = "/";
  };

    const handleGameStat = async () => {
      navigate("/game/stats")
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
          <button className="logout-button logout-top-bottom" onClick={handleGameStat}>
            Game Stat
          </button>
            <div className="boxes-container">
              <Box1 setIsOnline={setIsOnline} />
              <Box2 />
              <Box3 />
          </div>
        <p>Pong Club 42 | Transcendence</p>
      </div>
    </div>
  );
};

export default Profile;
