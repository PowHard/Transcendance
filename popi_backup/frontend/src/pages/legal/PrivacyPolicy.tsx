import "../../css/legal/Legal.css";

export default function PrivacyPolicy() {
  return (
    <div className="legal-container">
      <div className="legal-content">
        <h1>Privacy Policy</h1>
        <p className="last-updated">Last updated: December 2025</p>

        <section>
          <h2>1. Introduction</h2>
          <p>
            Welcome to ft_transcendence ("we," "our," or "us"). We are committed to protecting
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
            <li><strong>Profile Information:</strong> Display name, avatar image, and any other information you choose to add to your profile</li>
            <li><strong>Communication Data:</strong> Messages sent through our chat system to other users</li>
          </ul>

          <h3>2.2 Automatically Collected Information</h3>
          <p>When you access our service, we automatically collect:</p>
          <ul>
            <li><strong>Usage Data:</strong> Game statistics, match history, scores, wins, losses, and rankings</li>
            <li><strong>Log Data:</strong> IP address, browser type, access times, and pages viewed</li>
            <li><strong>Session Data:</strong> Information about your online status and activity within the application</li>
          </ul>
        </section>

        <section>
          <h2>3. How We Use Your Information</h2>
          <p>We use the collected information for the following purposes:</p>
          <ul>
            <li><strong>Account Management:</strong> To create and manage your user account, authenticate your identity, and provide access to our services</li>
            <li><strong>Game Features:</strong> To enable gameplay, track your progress, maintain leaderboards, and match you with other players</li>
            <li><strong>Communication:</strong> To facilitate chat between users and send important notifications about your account or the service</li>
            <li><strong>Personalization:</strong> To display your profile information and avatar to other users</li>
            <li><strong>Security:</strong> To detect, prevent, and address technical issues, fraud, or abuse</li>
            <li><strong>Improvement:</strong> To analyze usage patterns and improve our service</li>
          </ul>
        </section>

        <section>
          <h2>4. Data Storage and Security</h2>
          <p>
            Your data is stored securely in our database. We implement appropriate technical
            and organizational measures to protect your personal information, including:
          </p>
          <ul>
            <li>Password hashing using industry-standard algorithms</li>
            <li>HTTPS encryption for all data transmission</li>
            <li>Secure database access controls</li>
            <li>Regular security assessments</li>
          </ul>
          <p>
            However, no method of transmission over the Internet or electronic storage is
            100% secure. While we strive to protect your personal information, we cannot
            guarantee its absolute security.
          </p>
        </section>

        <section>
          <h2>5. Data Sharing and Disclosure</h2>
          <p>We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:</p>
          <ul>
            <li><strong>Public Profile Information:</strong> Your username, avatar, and game statistics may be visible to other users of the platform</li>
            <li><strong>Chat Messages:</strong> Messages are shared with the intended recipients</li>
            <li><strong>Legal Requirements:</strong> If required by law or in response to valid legal requests</li>
            <li><strong>Protection:</strong> To protect our rights, privacy, safety, or property</li>
          </ul>
        </section>

        <section>
          <h2>6. Your Rights</h2>
          <p>You have the following rights regarding your personal data:</p>
          <ul>
            <li><strong>Access:</strong> You can request a copy of your personal data</li>
            <li><strong>Correction:</strong> You can update or correct your profile information at any time</li>
            <li><strong>Deletion:</strong> You can request the deletion of your account and associated data</li>
            <li><strong>Data Portability:</strong> You can request your data in a machine-readable format</li>
            <li><strong>Withdraw Consent:</strong> You can withdraw your consent at any time by deleting your account</li>
          </ul>
          <p>
            To exercise any of these rights, please contact us or use the account settings
            in the application.
          </p>
        </section>

        <section>
          <h2>7. Data Retention</h2>
          <p>
            We retain your personal information for as long as your account is active or as
            needed to provide you with our services. If you delete your account, we will
            delete your personal information within 30 days, except where we are required
            to retain it for legal purposes.
          </p>
          <p>
            Game statistics and match history may be retained in anonymized form for
            analytical purposes.
          </p>
        </section>

        <section>
          <h2>8. Cookies and Tracking</h2>
          <p>
            We use essential cookies and local storage to maintain your session and
            authentication status. These are necessary for the proper functioning of our
            service and cannot be disabled.
          </p>
        </section>

        <section>
          <h2>9. Children's Privacy</h2>
          <p>
            Our service is not intended for users under the age of 15. We do not knowingly
            collect personal information from children under 15. If we discover that we have
            collected personal information from a child under 15, we will delete it immediately.
          </p>
        </section>

        <section>
          <h2>10. Changes to This Policy</h2>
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
          <h2>11. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy or our data practices,
            please contact us at:
          </p>
          <p className="contact-info">
            Email: contact@ft-transcendence.42.fr<br />
            Project: ft_transcendence - 42 School
          </p>
        </section>

        <div className="back-link">
          <a href="/">Back to Home</a>
        </div>
      </div>
    </div>
  );
}
