/**
 * @brief Terms of Service page component for ft_transcendence
 * @description Displays the complete terms of service outlining user obligations,
 *              prohibited conduct, intellectual property, and legal disclaimers.
 */

import "../../css/legal/Legal.css";

/**
 * @brief React functional component that renders the Terms of Service page
 * @returns JSX.Element - The complete terms of service page layout
 */
export default function TermsOfService() {
  return (
    /** @brief Main container with dark gradient background */
    <div className="legal-container">
      {/** @brief Content card with glassmorphism effect */}
      <div className="legal-content">
        <h1>Terms of Service</h1>
        <p className="last-updated">Last updated: December 2025</p>

        <section>
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing or using ft_transcendence ("the Service"), you agree to be bound
            by these Terms of Service ("Terms"). If you do not agree to these Terms, you
            may not access or use the Service.
          </p>
          <p>
            These Terms apply to all visitors, users, and others who access or use the Service.
          </p>
        </section>

        <section>
          <h2>2. Description of Service</h2>
          <p>
            ft_transcendence is a web-based gaming platform that provides:
          </p>
          <ul>
            <li>Online multiplayer games</li> {/*TEMP*/}
            <li>User profiles and customization</li>
            <li>Real-time chat and messaging between users</li> {/*TEMP*/}
            <li>Game statistics, leaderboards, and match history</li>
            <li>Social features including friend lists and user interactions</li> {/*TEMP*/}
          </ul>
        </section>

        <section>
          <h2>3. User Accounts</h2>

          <h3>3.1 Account Creation</h3>
          <p>To use certain features of the Service, you must create an account. You agree to:</p>
          <ul>
            <li>Provide accurate, current, and complete information during registration</li>
            <li>Maintain and promptly update your account information</li>
            <li>Maintain the security of your password and account</li>
            <li>Accept responsibility for all activities that occur under your account</li>
            <li>Notify us immediately of any unauthorized use of your account</li>
          </ul>

          <h3>3.2 Account Requirements</h3>
          <ul>
            <li>You must be at least 15 years old to create an account</li>
            <li>You may only create one account per person</li>
            <li>Your username must not be offensive, misleading, or impersonate others</li>
          </ul>

          <h3>3.3 Account Termination</h3>
          <p>
            We reserve the right to suspend or terminate your account at any time for
            violation of these Terms, without prior notice or liability.
          </p>
        </section>

        <section>
          <h2>4. User Conduct</h2>
          <p>When using our Service, you agree NOT to:</p>

          <h3>4.1 General Prohibitions</h3>
          <ul>
            <li>Violate any applicable laws or regulations</li>
            <li>Infringe upon the rights of others</li>
            <li>Use the Service for any illegal or unauthorized purpose</li>
            <li>Transmit any malware, viruses, or harmful code</li>
          </ul>

          <h3>4.2 Gaming Conduct</h3>
          <ul>
            <li>Use cheats, exploits, automation software, bots, or hacks</li>
            <li>Manipulate game outcomes or rankings fraudulently</li>
            <li>Intentionally disconnect or abandon games to avoid losses</li>
            <li>Exploit bugs or glitches instead of reporting them</li>
            <li>Engage in match-fixing or collusion with other players</li>
          </ul>

          <h3>4.3 Social Conduct</h3>
          <ul>
            <li>Harass, bully, threaten, or intimidate other users</li>
            <li>Send spam, unsolicited messages, or advertisements</li>
            <li>Use offensive, discriminatory, or hateful language</li>
            <li>Share inappropriate, explicit, or illegal content</li>
            <li>Impersonate other users or staff members</li>
            <li>Share personal information of others without consent</li>
          </ul>
        </section>

        <section>
          <h2>5. User Content</h2>

          <h3>5.1 Your Content</h3>
          <p>
            You retain ownership of content you submit, post, or display on the Service
            (such as profile information, avatars, and chat messages). By submitting content,
            you grant us a non-exclusive, worldwide, royalty-free license to use, display,
            and distribute such content within the Service.
          </p>

          <h3>5.2 Content Standards</h3>
          <p>Your content must not:</p>
          <ul>
            <li>Be illegal, harmful, threatening, abusive, or harassing</li>
            <li>Be defamatory, vulgar, obscene, or invasive of privacy</li>
            <li>Infringe any patent, trademark, copyright, or other rights</li>
            <li>Contain software viruses or any harmful code</li>
          </ul>

          <h3>5.3 Content Removal</h3>
          <p>
            We reserve the right to remove any content that violates these Terms or that we
            find objectionable, without prior notice.
          </p>
        </section>

        <section>
          <h2>6. Intellectual Property</h2>
          <p>
            The Service and its original content (excluding user content), features, and
            functionality are owned by the ft_transcendence team and are protected by
            international copyright, trademark, and other intellectual property laws.
          </p>
          <p>
            You may not copy, modify, distribute, sell, or lease any part of our Service
            without explicit written permission.
          </p>
        </section>

        {/** @brief Section 7: Reference to privacy policy and GDPR rights */}
        <section>
          <h2>7. Privacy and Data Protection</h2>
          <p>
            Your use of the Service is also governed by our Privacy Policy. Please review
            our <a href="/privacy-policy">Privacy Policy</a> to understand our data practices.
          </p>
          <p>
            Under the General Data Protection Regulation (GDPR), you have specific rights
            regarding your personal data, including the right to access, rectify, delete,
            and port your data. You also have the right to lodge a complaint with the CNIL
            (Commission Nationale de l'Informatique et des Libertés) if you believe your
            rights have been violated.
          </p>
        </section>

        <section>
          <h2>8. Disclaimers</h2>

          <h3>8.1 Service Availability</h3>
          <p>
            The Service is provided "as is" and "as available" without warranties of any kind.
            We do not guarantee that the Service will be uninterrupted, secure, or error-free.
          </p>

          <h3>8.2 Game Results</h3>
          <p>
            We are not responsible for game outcomes, rankings, or statistics. Technical issues
            may occasionally affect game results.
          </p>
        </section>

        <section>
          <h2>9. Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by law, the ft_transcendence team shall not be
            liable for any indirect, incidental, special, consequential, or punitive damages,
            including but not limited to loss of data, profits, or goodwill, arising from:
          </p>
          <ul>
            <li>Your use or inability to use the Service</li>
            <li>Any unauthorized access to your account</li>
            <li>Any interruption or cessation of the Service</li>
            <li>Any bugs, viruses, or errors in the Service</li>
            <li>Any content or conduct of third parties on the Service</li>
          </ul>
        </section>

        <section>
          <h2>10. Indemnification</h2>
          <p>
            You agree to defend, indemnify, and hold harmless the ft_transcendence team from
            any claims, damages, losses, or expenses arising from your use of the Service or
            violation of these Terms.
          </p>
        </section>

        <section>
          <h2>11. Modifications to Service</h2>
          <p>
            We reserve the right to modify, suspend, or discontinue the Service (or any part
            thereof) at any time, with or without notice. We shall not be liable to you or
            any third party for any modification, suspension, or discontinuation of the Service.
          </p>
        </section>

        <section>
          <h2>12. Changes to Terms</h2>
          <p>
            We reserve the right to modify these Terms at any time. We will notify users of
            any material changes by posting the new Terms on this page and updating the
            "Last updated" date.
          </p>
          <p>
            Your continued use of the Service after any changes constitutes acceptance of
            the new Terms.
          </p>
        </section>

        <section>
          <h2>13. Governing Law</h2>
          <p>
            These Terms shall be governed by and construed in accordance with the laws of
            France, without regard to its conflict of law provisions.
          </p>
        </section>

        <section>
          <h2>14. Severability</h2>
          <p>
            If any provision of these Terms is found to be unenforceable or invalid, that
            provision shall be limited or eliminated to the minimum extent necessary, and
            the remaining provisions shall remain in full force and effect.
          </p>
        </section>

        <section>
          <h2>15. Service Provider</h2>
          <p>
            The Service is operated by:
          </p>
          <p className="contact-info">
            <strong>ft_transcendence Team</strong><br />
            42 School Project<br />
            Email: contact@ft-transcendence.42.fr
          </p>
        </section>

        <section>
          <h2>16. Contact Us</h2>
          <p>
            If you have any questions about these Terms of Service, please contact us at:
          </p>
          <p className="contact-info">
            Email: contact@ft-transcendence.42.fr<br />
            Project: ft_transcendence - 42 School
          </p>
        </section>

        {/** @brief Navigation link to return to homepage */}
        <div className="back-link">
          <a href="/">Back to Home</a>
        </div>
      </div>
    </div>
  );
}
