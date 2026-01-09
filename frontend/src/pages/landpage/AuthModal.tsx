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
  { label: "At least 1 special character", test: (p: string) => /[!@#$%^&*]/.test(p) },
];


const AuthModal: React.FC<AuthModalProps> = ({ mode, onClose }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [passwordValid, setPasswordValid] = useState(false);
  const navigate = useNavigate();

// Check password rules live
  useEffect(() => {
    const allValid = passwordRules.every((rule) => rule.test(password));
    setPasswordValid(allValid);
  }, [password]);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateEmail(email)) {
    alert("Please enter a valid email.");
    return;
  }

  if (mode === "signup") {
      if (!passwordValid) {
        alert("Password does not meet all requirements.");
        return;
      }
      if (password !== repeatPassword) {
        alert("Passwords do not match.");
        return;
      }
      if (!acceptedTerms) {
        alert("Please accept Privacy Policy & Terms of Service");
        return;
      }
    }

    console.log({ email, password, repeatPassword, mode });
    alert(`${mode === "signup" ? "signup" : "login"} submitted!`);

    onClose(); //close the modal

    try {
    const res = await fetch(`/api/auth/${mode}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    console.log("Response from gateway:", data);
      //console.log("HTTP status code:", res.status);
      // check based on data.statusCode
    if (data.statusCode && data.statusCode >= 400) {
      // error → stay in the page
      alert(data.message || "Something went wrong");
      return; // stop redirect
    }

    // if good → redirect in profile
    localStorage.setItem("user", JSON.stringify(data));
    localStorage.setItem("token", data.access_token);
    navigate("/profile");
    onClose();
  } catch (err) {
    console.error("Error sending request:", err);
    alert("Something went wrong. Please try again.");
  }

};

  return (
    <div className="fullscreen-modal">
      <div className="modal-content">
        <button className="close-button" onClick={onClose}>×</button>
        <h2>{mode === "signup" ? "Sign Up" : "Login"}</h2>
        <form onSubmit={handleSubmit}>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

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
              <input
                type="password"
                id="repeatPassword"
                name="repeatPassword"
                placeholder="Repeat Password"
                value={repeatPassword}
                onChange={(e) => setRepeatPassword(e.target.value)}
                required
              />
              <label className="terms-label" htmlFor="acceptedTerms">
                <input
                  type="checkbox"
                  id="acceptedTerms"
                  name="acceptedTerms"
                  checked={acceptedTerms}
                  onChange={() => setAcceptedTerms(!acceptedTerms)}
                />
                I accept the <a href="/privacy-policy" target="_blank">Privacy Policy</a> &{" "}
                <a href="/terms-of-service" target="_blank">Terms of Service</a>
              </label>
            </>
          )}

          <button
            type="submit"
            className="submit-button"
            disabled={
              mode === "signup" &&
              (!passwordValid || password !== repeatPassword || !acceptedTerms)
            }
          >
            {mode === "signup" ? "Sign Up" : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AuthModal;
