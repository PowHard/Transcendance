//login and signup popup controller

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./useAuth";
import { AuthForm } from "./AuthForm";
import "../../../css/landpage/SignupModal.css";

interface Props {
  mode: "login" | "signup";
  onClose: () => void;
}

export default function AuthModal({ mode, onClose }: Props) {
  const navigate = useNavigate();
  const { submit, loading, error, setError } = useAuth(mode);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await submit(email, password, repeatPassword, acceptedTerms);
      navigate("/profile");
      onClose();
    } catch (err: any) {
      setError(err.message);
    }
  }

  return (
    <div className="fullscreen-modal">
      <div className="modal-content">
        <button className="close-button" onClick={onClose}>
          ×
        </button>

        <h2>{mode === "signup" ? "Sign Up" : "Login"}</h2>

        <form onSubmit={handleSubmit}>
          <AuthForm
            mode={mode}
            email={email}
            password={password}
            repeatPassword={repeatPassword}
            acceptedTerms={acceptedTerms}
            setEmail={setEmail}
            setPassword={setPassword}
            setRepeatPassword={setRepeatPassword}
            setAcceptedTerms={setAcceptedTerms}
          />

          {error && <p className="error">{error}</p>}

          <button
            type="submit"
            className="submit-button"
            disabled={loading}
          >
            {loading ? "Loading..." : mode === "signup" ? "Sign Up" : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}
