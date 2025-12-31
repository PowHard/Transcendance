import React from "react";
import "../../css/landpage/videoLandpage.css";
import landVideo from "../../assets/videos/landpage.mp4";

const VideoLandpage: React.FC = () => {
  return (
    <div className="video-preview">
      <video src={landVideo} autoPlay loop muted playsInline className="preview-video" />
      <video src={landVideo} autoPlay loop muted playsInline className="preview-video" />
    </div>
  );
};

export default VideoLandpage;