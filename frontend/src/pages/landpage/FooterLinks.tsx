import "../../css/landpage/FooterLinks.css";

export default function FooterLinks() {
  return (
    <div className="links-container">
      <a href="/privacy-policy" className="footer-link">Privacy Policy</a>
      <span className="separator">|</span>
      <a href="/terms-of-service" className="footer-link">Terms of Service</a>
    </div>
  );
}
