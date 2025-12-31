import { useState } from "react";
import "../../css/landpage/ImageFortnite.css";
import DiscordImage from "../../assets/avatars/fortnite.png";
import DiscordImage2 from "../../assets/avatars/fortnite.avif";

import AuthModal from "./auth/AuthModal";

export default function ImageFortnite() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"signup" | "login">("signup");


  return (
    <div className="image-container">
      <div className="images-row">
          <img
            src={DiscordImage}
            alt="Community Illustration"
            className="animated-image"
          />
          <img
            src={DiscordImage2}
            alt="Community Illustration"
            className="animated-image"
          />
        </div>
	  {/* Button under the image */}
      <button
       className="start-now-button"
          onClick={() => {
            setAuthMode("signup");
            setAuthModalOpen(true);
          }}
        >
          Start Now
        </button>

        {authModalOpen && (
          <AuthModal
            mode={authMode}
            onClose={() => setAuthModalOpen(false)}
          />
        )}
    </div>
  );
}
