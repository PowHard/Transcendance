/**
 * @brief Privacy Policy page component for ft_transcendence
 * @description Displays the complete privacy policy explaining data collection,
 *              usage, storage, and user rights regarding personal information.
 */

import "../../css/legal/Legal.css";

/**
 * @brief React functional component that renders the Privacy Policy page
 * @returns JSX.Element - The complete privacy policy page layout
 */
export default function PrivacyPolicy() {
  return (
	/** @brief Main container with dark gradient background */
	<div className="legal-container">
	  {/** @brief Content card with glassmorphism effect */}
	  <div className="legal-content">
		<h1>Privacy Policy</h1>
		<p className="last-updated">Last updated: january 2026</p>

		<section>
		  <h2>1. Introduction</h2>
		  <p>
			Welcome to ft_transcendence. We are committed to protecting
			your personal information and your right to privacy. This Privacy Policy explains
			how we collect, use, disclose, and safeguard your information when you use our
			web application.
		  </p>
		  <p>
			By using our service, you agree to the collection and use of information in
			accordance with this policy.
		  </p>
		</section>

		<section>
		  <h2>2. Information We Collect</h2>

		  <h3>2.1 Personal Information</h3>
		  <p>We collect information that you provide directly to us:</p>
		  <ul>
			<li><strong>Account Information:</strong> Email address, username, and password (stored in encrypted/hashed form)</li>
			<li><strong>Profile Information:</strong> username, avatar image</li>
		  </ul>

		  <h3>2.2 Automatically Collected Information</h3>
		  <p>When you access our service, we automatically collect:</p>
		  <ul>
			<li><strong>Usage Data:</strong> Game statistics, match history, scores, wins and losses</li>
			<li><strong>Session Data:</strong> Information about your online status and activity within the application</li>
		  </ul>
		</section>

		<section>
		  <h2>3. Legal Basis for Processing</h2>
		  <p>
			We process your personal data based on the following legal grounds under GDPR (General Data Protection Regulation) Article 6:
		  </p>
		  <ul>
			<li><strong>Contract Performance (Art. 6.1.b):</strong> Processing necessary to provide you with our gaming services, manage your account, and enable gameplay features</li>
			<li><strong>Legal Obligation (Art. 6.1.c):</strong> When we are required to retain or disclose data by law</li>
			<li><strong>Legitimate Interests (Art. 6.1.f):</strong> For security purposes, fraud prevention, service improvement</li>
		  </ul>
		</section>

		<section>
		  <h2>4. How We Use Your Information</h2>
		  <p>We use the collected information for the following purposes:</p>
		  <ul>
			<li><strong>Account Management:</strong> To create and manage your user account, authenticate your identity, and provide access to our services</li>
			<li><strong>Game Features:</strong> To enable gameplay and track your progress</li>
			<li><strong>Security:</strong> To detect, prevent and address technical issues</li>
			<li><strong>Improvement:</strong> To analyze usage patterns and improve our service</li>
		  </ul>
		</section>

		<section>
		  <h2>5. Data Storage and Security</h2>
		  <p>
			Your data is stored securely in our database. We implement appropriate technical
			and organizational measures to protect your personal information, including:
		  </p>
		  <ul>
			<li>Password hashing using industry-standard algorithms</li>
			<li>HTTPS encryption for all data transmission</li>
			<li>Secure database access controls</li>
		  </ul>
		  <p>
			However, no method of transmission over the Internet or electronic storage is
			100% secure. While we strive to protect your personal information, we cannot
			guarantee its absolute security.
		  </p>
		</section>

		<section>
		  <h2>6. Data Sharing and Disclosure</h2>
		  <p>We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:</p>
		  <ul>
			<li><strong>Public Profile Information:</strong> Your username may be visible to other fiends of the platform</li>
			<li><strong>Legal Requirements:</strong> If required by law or in response to valid legal requests</li>
			<li><strong>Protection:</strong> To protect our rights, privacy, safety, or property</li>
		  </ul>
		</section>

		<section>
		  <h2>7. International Data Transfers</h2>
		  <p>
			Your data is primarily stored and processed within the European Union. If any data
			transfer outside the EU/EEA is necessary, we ensure appropriate safeguards are in
			place in accordance with GDPR requirements, including:
		  </p>
		  <ul>
			<li>Standard Contractual Clauses (SCCs) approved by the European Commission</li>
			<li>Adequacy decisions for countries with equivalent data protection laws</li>
			<li>Your explicit consent for specific transfers when required</li>
		  </ul>
		</section>

		<section>
		  <h2>8. Two-Factor Authentication</h2>
		  <p>
			We offer optional two-factor authentication (2FA) using Time-based One-Time
			Passwords (TOTP). When enabled, we store an encrypted secret key to generate
			verification codes compatible with authenticator apps (Google Authenticator, etc.).
			You can enable or disable 2FA at any time in your account profile.
		  </p>
		</section>

		<section>
		  <h2>9. Friends System</h2>
		  <p>You can add other users as friends using their username. When you add a friend:</p>
		  <ul>
			<li>Your username becomes visible to them</li>
			<li>Their online status is displayed in your friends list</li>
			<li>Friend relationships are stored in our database</li>
		  </ul>
		</section>

		<section>
		  <h2>10. Session Management</h2>
		  <p>
			We use JSON Web Tokens (JWT) to manage your authentication session. Your token
			is stored locally in your browser and contains your user identifier and email.
			Only one active session per account is allowed at a time.
		  </p>
		</section>

		<section>
		  <h2>11. Real-Time Features</h2>
		  <p>
			Our game uses WebSocket technology for real-time communication.
			During gameplay, the following data is transmitted:
		  </p>
		  <ul>
			<li>Game state (ball position, paddle positions, scores)</li>
			<li>Player inputs (paddle movement commands)</li>
		  </ul>
		  <p>
			This data is temporary and not stored after the game session ends.
		  </p>
		</section>

		<section>
		  <h2>12. Avatar Images</h2>
		  <p>
			You can upload a custom profile picture. We accept JPG, JPEG, and PNG formats.
			Avatar images are stored on our servers and associated with your account.
			A default avatar is provided if you do not upload one.
		  </p>
		</section>

		<section>
		  <h2>13. Game Data</h2>
		  <p>We collect and store the following game-related information:</p>
		  <ul>
			<li><strong>Match History:</strong> Records of your games including opponent name, scores, winner, and date</li>
			<li><strong>Statistics:</strong> Total games played, wins, losses, and win rate</li>
			<li><strong>Game Types:</strong> Pong matches against AI or guest players</li>
		  </ul>
		  <p>
			This data is used to track your progress and display your gaming history.
		  </p>
		</section>

		<section>
		  <h2>14. Your Rights</h2>
		  <p>Under the GDPR (RGPD in French), you have the following rights regarding your personal data:</p>
		  <ul>
			<li><strong>Right to Rectification (Art. 16):</strong> You can update or correct your profile information at any time</li>
			<li><strong>Right to Erasure (Art. 17):</strong> You can request the deletion of your account</li>
			<li><strong>Right to Withdraw Consent:</strong> You can withdraw your consent at any time by deleting your account</li>
		  </ul>
		</section>

		<section>
		  <h2>15. Right to Lodge a Complaint</h2>
		  <p>
			If you believe that your data protection rights have been violated, you have the
			right to lodge a complaint with a supervisory authority. In France, the competent
			authority is:
		  </p>
		  <p className="contact-info">
			<strong>CNIL (Commission Nationale de l'Informatique et des Libertés)</strong><br />
			3 Place de Fontenoy, TSA 80715<br />
			75334 Paris Cedex 07, France<br />
			Website: <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">www.cnil.fr</a>
		  </p>
		</section>

		<section>
		  <h2>16. Data Retention</h2>
		  <p>
			We retain your personal information for as long as your account is active or as
			needed to provide you with our services. If you delete your account, we will
			delete all your personal data immediatly
		  </p>
		</section>

		<section>
		  <h2>17. Children's Privacy</h2>
		  <p>
			Our service is not intended for users under the age of 15. It's the numeric majority in France. We do not knowingly
			collect personal information from children under 15. If we discover that we have
			collected personal information from a child under 15, we will delete it immediately.
		  </p>
		</section>

		<section>
		  <h2>18. Changes to This Policy</h2>
		  <p>
			We may update this Privacy Policy from time to time. We will notify you of any
			changes by posting the new Privacy Policy on this page and updating the "Last
			updated" date.
		  </p>
		  <p>
			You are advised to review this Privacy Policy periodically for any changes.
		  </p>
		</section>

		<section>
		  <h2>19. Contact Us</h2>
		  <p>
			If you have any questions about this Privacy Policy or our data practices,
			please contact us at:
		  </p>
		  <p className="contact-info">
			<strong>ft_transcendence Team</strong><br />
			Email: contact@ft-transcendence.42.fr<br />
			Project: ft_transcendence - 42 School
		  </p>
		</section>

		{/* <div className="back-link">
		  <a href="/">Back to Home</a>
		</div> */}

		{/* closing the tab of privacy policy */}
		<div className="back-link">
		  <a
		    href="#"
		    onClick={(e) => {
		      e.preventDefault();
		      window.close();
		    }}
		  >
		    Back to Home
		  </a>
		</div>
	  </div>
	</div>
  );
}
