import "../../css/landpage/FooterLinks.css";
import { Link } from "react-router-dom";

export default function FooterLinks() {
  return (
    <div className="links-container">
      <span
        className="footer-link"
        onClick={() => window.open("/privacy-policy", "_blank")}
      >
        Privacy Policy
      </span>
      <span className="separator">|</span>
      <span
        className="footer-link"
        onClick={() => window.open("/terms-of-service", "_blank")}
      >
        Terms of Service
      </span>
    </div>
  );
}
