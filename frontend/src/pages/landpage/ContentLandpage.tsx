import React from "react";
import "../../css/landpage/App.css";
import "../../css/landpage/background.css";
import "../../css/landpage/textboxWelcome.css";

const ContentLandpage: React.FC = () => {
  return (
      <div className="text-box">
        <p>Transcendence is a modern, real-time Pong game built as a full web application.</p>
        <p>Challenge friends in fast-paced matches, climb the leaderboards, and join tournaments.</p>
        <p>Built with cutting-edge web technologies, it combines multiplayer gameplay, networking, and secure design.</p>
        <p>Experience arcade-style fun with floating avatars, dynamic backgrounds, and interactive gameplay.</p>
  </div>
  );
};

export default ContentLandpage;