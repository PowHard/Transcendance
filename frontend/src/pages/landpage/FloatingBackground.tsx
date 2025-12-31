import { useMemo } from "react";
import "../../css/landpage/App.css";
import "../../css/landpage/background.css";
import "../../css/landpage/textboxWelcome.css";
import ContentLandpage from "./ContentLandpage";
import VideoLandpage from "./VideoLandpage";
import CreatorsSection from "./CreatorsSection";
import ImageFortnite from "./ImageFortnite";
import FooterLinks from "./FooterLinks";

import avatar1 from "../../assets/avatars/avatar1.jpg";
import avatar2 from "../../assets/avatars/avatar2.jpeg";
import avatar3 from "../../assets/avatars/avatar3.webp";
import avatar4 from "../../assets/avatars/avatar4.jpg";
import avatar5 from "../../assets/avatars/avatar5.jpeg";
import avatar6 from "../../assets/avatars/avatar6.jpeg";
import avatar7 from "../../assets/avatars/avatar7.jpeg";
import avatar8 from "../../assets/avatars/avatar8.jpeg";
import avatar9 from "../../assets/avatars/avatar9.jpeg";
import avatar10 from "../../assets/avatars/avatar10.jpeg";
import avatar11 from "../../assets/avatars/avatar11.jpeg";
import avatar12 from "../../assets/avatars/avatar12.jpeg";
import avatar13 from "../../assets/avatars/avatar13.jpeg";
import avatar14 from "../../assets/avatars/avatar14.jpeg";
import avatar15 from "../../assets/avatars/avatar15.jpeg";
import avatar16 from "../../assets/avatars/avatar16.jpeg";
import avatar17 from "../../assets/avatars/avatar17.jpeg";
import avatar18 from "../../assets/avatars/avatar18.png";
import avatar19 from "../../assets/avatars/avatar19.jpeg";
import avatar20 from "../../assets/avatars/avatar20.jpeg";
import avatar21 from "../../assets/avatars/avatar21.jpeg";
import avatar22 from "../../assets/avatars/avatar22.jpeg";
import avatar23 from "../../assets/avatars/avatar23.jpeg";

//avatars array
const avatars = [
  avatar1, avatar2, avatar3, avatar4, avatar5,
  avatar6, avatar7, avatar8, avatar9, avatar10,
  avatar11, avatar12, avatar13, avatar14, avatar15,
  avatar16, avatar17, avatar18, avatar19, avatar20,
  avatar21, avatar22, avatar23
];

// number of floating bubbles
const NUM_BUBBLES = 50;

// Bubbles array
const bubbles: number[] = Array.from({ length: NUM_BUBBLES }, (_, i) => i);

// random number
function getRandom(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

const FloatingBackground: React.FC = () => {

	const colors = ["#ffffff", "#f0f0f0", "#e6e6e6", "#cccccc"];
  
  // 🫧 ΣΤΑΘΕΡΑ bubbles → ΕΔΩ
  const bubbleData = useMemo(() => {
    return bubbles.map((_, i) => ({
      id: i,
      size: getRandom(20, 60),
      top: getRandom(0, 100),
      left: getRandom(0, 100),
      x: getRandom(-20, 20),
      y: getRandom(-20, 20),
      duration: getRandom(5, 15),
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
  }, []);

  const avatarData = useMemo(() => {
  return avatars.map((avatar, i) => ({
    id: i,
    src: avatar,
    size: getRandom(30, 50),
    top: getRandom(0, 100),
    left: getRandom(0, 100),
    x: getRandom(-20, 20),
    y: getRandom(-20, 20),
    duration: getRandom(5, 15),
  }));
}, []);
  
  return (
  <div className="floating-container">
    {/* Bubbles */}
    {bubbleData.map(bubble => (
      <div
        key={`bubble-${bubble.id}`}
        className="particle"
        style={{
          width: `${bubble.size}px`,
          height: `${bubble.size}px`,
          top: `${bubble.top}%`,
          left: `${bubble.left}%`,
          backgroundColor: bubble.color,
          "--x": `${bubble.x}px`,
          "--y": `${bubble.y}px`,
          animationDuration: `${bubble.duration}s`,
        } as React.CSSProperties}
      />
    ))}

    {/* Avatars */}
    {avatarData.map(avatar => (
      <img
        key={`avatar-${avatar.id}`}
        src={avatar.src}
        className="avatar"
        style={{
          width: `${avatar.size}px`,
          height: `${avatar.size}px`,
          top: `${avatar.top}%`,
          left: `${avatar.left}%`,
          "--x": `${avatar.x}px`,
          "--y": `${avatar.y}px`,
          animationDuration: `${avatar.duration}s`,
          opacity: 0.7,
        } as React.CSSProperties}
        alt={`avatar-${avatar.id}`}
      />
    ))}

    {/* Content */}
    <div className="content">
      <h1 className="wave-h1">Welcome to our community.</h1>
      <ContentLandpage />
    </div>

    {/* Full-width Video Section */}
    <div className="video-section">
      <VideoLandpage />
    </div>

    {/* Υπόλοιπα sections */}
    <div className="content">
      <CreatorsSection />
      <ImageFortnite />
      <FooterLinks />
      <div style={{ height: "800px" }} />
    </div>
  </div>
);
};

export default FloatingBackground;