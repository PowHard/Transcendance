/* code for signup - login  */
import React, { useState } from "react";
import "../../css/landpage/SignupModal.css";
import { validateEmail, validatePassword } from "../../components/auth/emailPassAuth"
import { useNavigate } from "react-router-dom";

interface AuthModalProps {
  mode: "signup" | "login";
  onClose: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ mode, onClose }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateEmail(email)) {
    alert("Please enter a valid email.");
    return;
  }

  if (!validatePassword(password)) {
    alert("Password must be at least 6 characters and include a number.");
    return;
  }

  if (mode === "signup" && password !== repeatPassword) {
    alert("Passwords do not match.");
    return;
  }

    if (mode === "signup" && !acceptedTerms) {
      alert("Please accept Privacy Policy & Terms of Service");
      return;
    }

    console.log({ email, password, repeatPassword, mode });
    alert(`${mode === "signup" ? "signup" : "login"} submitted!`);

    onClose(); //close the modal
/*
    try {
    const res = await fetch(`http://localhost:3000/auth/${mode}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();

  if (!res.ok) {
    alert(data.message || "Something went wrong");
    return;
  }

  localStorage.setItem("token", data.access_token);
  localStorage.setItem("user", JSON.stringify(data.user));

  navigate("/profile");
  onClose();
} catch (err) {
  console.error("Error sending request:", err);
  alert("Something went wrong. Please try again.");
}
*/

      try {
    const res = await fetch(`http://localhost:3000/auth/${mode}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    console.log("Response from gateway:", data);
      //console.log("HTTP status code:", res.status);
      // Έλεγχος based on data.statusCode
    if (data.statusCode && data.statusCode >= 400) {
      // Σφάλμα → μένουμε στη σελίδα
      alert(data.message || "Something went wrong");
      return; // Σταματάμε το redirect
    }

    // Αν όλα καλά → redirect στο profile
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

          <button type="submit" className="submit-button">
            {mode === "signup" ? "Sign Up" : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AuthModal;
