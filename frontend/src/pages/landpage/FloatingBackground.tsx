import React, { useMemo } from "react";
import "../../css/landpage/App.css";
import "../../css/landpage/background.css";
import "../../css/landpage/textboxWelcome.css";
import ContentLandpage from "./ContentLandpage";
// import VideoLandpage from "./VideoLandpage";
import CreatorsSection from "./CreatorsSection";
import ImageFortnite from "./ImageFortnite";
import FooterLinks from "./FooterLinks";

// // number of floating bubbles
// const NUM_BUBBLES = 50;

// // Bubbles array
// const bubbles: number[] = Array.from({ length: NUM_BUBBLES }, (_, i) => i);

// // random number
// function getRandom(min: number, max: number) {
//   return Math.random() * (max - min) + min;
// }

const FloatingBackground: React.FC = () => {
	// const colors = ["#ffffff", "#f0f0f0", "#e6e6e6", "#cccccc"];
  // //bubbles
  // const bubbleData = useMemo(() => {
  //   return bubbles.map((_, i) => ({
  //     id: i,
  //     size: getRandom(20, 60),
  //     top: getRandom(0, 100),
  //     left: getRandom(0, 100),
  //     x: getRandom(-20, 20),
  //     y: getRandom(-20, 20),
  //     duration: getRandom(5, 15),
  //     color: colors[Math.floor(Math.random() * colors.length)],
  //   }));
  // }, []);

  return (
  <div className="floating-container">
    {/* Bubbles */}
    {/* {bubbleData.map(bubble => (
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
    ))} */}
    {/* Content */}
    <div className="content">
      <h1 className="wave-h1">Welcome to our community.</h1>
      <ContentLandpage />
    </div>

    {/* Full-width Video Section */}
    {/* <div className="video-section">
      <VideoLandpage />
    </div> */}

    {/*sections */}
    <div className="content">
      <CreatorsSection />
      <ImageFortnite />
      <FooterLinks />
      <div style={{ height: "150px" }} />
    </div>
  </div>
);
};

export default FloatingBackground;