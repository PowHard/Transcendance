//login signup logic

import { useState } from "react";
import { login, signup } from "./auth.api";

type AuthMode = "login" | "signup";

export function useAuth(mode: AuthMode) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(
    email: string,
    password: string,
    repeatPassword?: string,
    acceptedTerms?: boolean
  ) 
  {
    setLoading(true);
    setError(null);

    try {
      if (mode === "signup") {
        if (!acceptedTerms) {
          throw new Error("You must accept the terms");
        }
        if (password !== repeatPassword) {
          throw new Error("Passwords do not match");
        }
      }

      const data =
        mode === "login" ? await login(email, password) : await signup(email, password);

      localStorage.setItem("token", data.access_token);

      const raw = localStorage.getItem("user");
      const existingUser = raw ? JSON.parse(raw) : {};

      localStorage.setItem(
        "user",
        JSON.stringify({
          ...existingUser,
          email,
        })
      );

      return data;
    } catch (err: any) {
      setError(err.message || "Authentication error");
      throw err;
    } finally {
      setLoading(false);
    }
  }

  return { submit, loading, error, setError };
}
