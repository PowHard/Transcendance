/* code for signup - login  */
import React, { useState, useEffect } from "react";
import "../../css/landpage/SignupModal.css";
import { validateEmail } from "../../components/auth/emailPassAuth"
import { useNavigate } from "react-router-dom";

interface AuthModalProps {
  mode: "signup" | "login";
  onClose: () => void;
}

// --- Password rules helper ---
const passwordRules = [
  { label: "At least 6 characters", test: (p: string) => p.length >= 6 },
  { label: "At least 1 number", test: (p: string) => /\d/.test(p) },
  { label: "At least 1 letter", test: (p: string) => /[A-Za-z]/.test(p) },
  { label: "At least 1 uppercase letter", test: (p: string) => /[A-Z]/.test(p) },
  { label: "At least 1 special character", test: (p: string) => /[!@?#$%^&*]/.test(p) },
];


const AuthModal: React.FC<AuthModalProps> = ({ mode, onClose }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [passwordValid, setPasswordValid] = useState(false);
  const [username, setUsername] = useState("");
  const navigate = useNavigate();
  //password tools
  const [showPassword, setShowPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  // 2FA Handling
  const [requires2FA, setRequires2FA] = useState(false);
  const [tempUserId, setTempUserId] = useState<string | null>(null);
  const [totpCode, setTotpCode] = useState("");

// Check password rules live
  useEffect(() => {
    const allValid = passwordRules.every((rule) => rule.test(password));
    setPasswordValid(allValid);
  }, [password]);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 5000); // 5 sec
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      showNotification("⚠ Please enter a valid email.");
      return;
  }

  if (mode === "signup") {
      if (!username.trim()) {
        showNotification("⚠ Username is required.");
        return;
      }

      if (username.length < 3) {
        showNotification("⚠ Username must be at least 3 characters.");
        return;
      }
      if (!passwordValid) {
        showNotification("⚠ Password does not meet all requirements.");
        return;
      }
      if (password !== repeatPassword) {
        showNotification("⚠ Passwords do not match.");
        return;
      }
      if (!acceptedTerms) {
        showNotification("⚠ Please accept Privacy Policy & Terms of Service");
        return;
      }
    }

    try {
        const res = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          mode === "signup"
            ? { email, password, username }
            : { email, password }
        ),
      });
        const data = await res.json();
      if (data.requires2FA && data.userId) {
        setRequires2FA(true);
        setTempUserId(data.userId);
        return; // display TOTP screen
      }

      if (!res.ok) {
        showNotification(`⚠ ${data.message || "Something went wrong"}`);
        return;
      }

      if (data.statusCode && data.statusCode >= 400) {
        // error → stay in the page
        showNotification(`⚠ ${data.message || "Something went wrong"}`);
        return; // stop redirect
      }

      // if good → redirect in profile
      localStorage.setItem("user", JSON.stringify(data));
      localStorage.setItem("token", data.access_token);
      navigate("/profile");
      onClose();
  } catch (err) {
    // console.error("Error sending request:", err);
    showNotification("⚠ Something went wrong. Please try again.");
  }

};

const handleTotpSubmit = async (e: React.FormEvent) => {
	e.preventDefault()
	try {
		const res = await fetch('/api/2fa/login', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json'},
			body: JSON.stringify({
				userId: tempUserId,
				code: totpCode
			}),
		});
		const data = await res.json();
		if (!res.ok) {
			showNotification(`⚠ ${data.message || "Code invalid"}`);
			return;
		}
		localStorage.setItem("user", JSON.stringify(data));
		localStorage.setItem("token", data.access_token);
		navigate("/profile");
		onClose();
	}
	catch (err) {
		// console.error("2FA Error:", err)
		showNotification("⚠ Something went wrong. Please try again.");

	}
};

  return (
    <div className="fullscreen-modal">
     {/* Toast notification */}
      {notification && (
       <div className="notification-toast">{notification}</div>
      )}
      <div className="modal-content">
        <button className="close-button" onClick={onClose}>×</button>
				{requires2FA ? (
		  // TOTP screen
		  <>
		    <h2>2FA verification</h2>
		    <p>Put the six number code of Google Authenticator</p>
		    <form onSubmit={handleTotpSubmit}>
		      <label htmlFor="totpCode"> digit code</label>
		      <input
		        type="text"
		        id="totpCode"
		        name="totpCode"
		        placeholder="000000"
		        value={totpCode}
		        onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
		        maxLength={6}
		        autoComplete="one-time-code"
		        required
		      />
		      <button type="submit" className="submit-button" disabled={totpCode.length !== 6}>
		        Verify
		      </button>
		      <button 
		        type="button" 
		        onClick={() => {
		          setRequires2FA(false);
		          setTotpCode("");
		          setTempUserId(null);
		        }}
		      >
		        ← Return
		      </button>
		    </form>
		  </>
		) : (
		<>
        <h2>{mode === "signup" ? "Sign Up" : "Login"}</h2>
        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            autoComplete="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {mode === "signup" && (
              <>
                <label htmlFor="username">Username</label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  minLength={3}
                  maxLength={20}
                  required
                />
              </>
            )}

          <label htmlFor="password">Password</label>
          <div className="password-field">
          <input
            type={showPassword ? "text" : "password"}
            id="password"
            name="password"
            placeholder="Password"
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="button"
            className="toggle-password"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

          {mode === "signup" && (
            <>
            <ul className="password-rules">
                {passwordRules.map((rule) => (
                  <li
                    key={rule.label}
                    className={rule.test(password) ? "valid" : "invalid"}
                  >
                    {rule.test(password) ? "✔" : "✖"} {rule.label}
                  </li>
                ))}
              </ul>

              <label htmlFor="repeatPassword">Repeat Password</label>
              <div className="password-field">
              <input
                type={showRepeatPassword ? "text" : "password"}
                id="repeatPassword"
                name="repeatPassword"
                autoComplete="new-password"
                placeholder="Repeat Password"
                value={repeatPassword}
                onChange={(e) => setRepeatPassword(e.target.value)}
                required
              />

                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowRepeatPassword(!showRepeatPassword)}
                >
                  {showRepeatPassword ? "Hide" : "Show"}
                </button>
              </div>

              <label className="terms-label" htmlFor="acceptedTerms">
                <input
                  type="checkbox"
                  id="acceptedTerms"
                  name="acceptedTerms"
                  checked={acceptedTerms}
                  onChange={() => setAcceptedTerms(!acceptedTerms)}
                />
                I accept the {" "}
                <span
                  className="terms-link"
                  onClick={(e) => {
                    e.preventDefault();
                    window.open("/privacy-policy", "_blank");
                  }}
                >
                  Privacy Policy
                </span>{" "}
                &{" "}
                <span
                  className="terms-link"
                  onClick={(e) => {
                    e.preventDefault();
                    window.open("/terms-of-service", "_blank");
                  }}
                >
                  Terms of Service
                </span>
              </label>
            </>
          )}

          <button
            type="submit"
            className="submit-button"
            onClick={() => {
              if (mode === "signup") {
                if (!passwordValid) {
                  showNotification("⚠ Password does not meet all requirements.");
                } else if (password !== repeatPassword) {
                  showNotification("⚠ Passwords do not match.");
                } else if (!acceptedTerms) {
                  showNotification("⚠ Please accept Privacy Policy & Terms of Service");
                }
              }
            }}
          >
            {mode === "signup" ? "Sign Up" : "Login"}
          </button>
        </form>
		</>
		)}

      </div>
    </div>
  );
};

export default AuthModal;
