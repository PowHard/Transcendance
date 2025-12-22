import React from "react";
import "../css/videoLandpage.css";
import landVideo from "../assets/videos/landpage.mp4";

const VideoLandpage: React.FC = () => {
  return (
	<div className="video-preview">
      <video
        src={landVideo} // χρησιμοποιούμε το imported path
        autoPlay
        loop
        muted
        playsInline
        className="preview-video"
      />
    </div>
  );
};

export default VideoLandpage;