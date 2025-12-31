//input only

interface AuthFormProps {
  mode: "login" | "signup";
  email: string;
  password: string;
  repeatPassword: string;
  acceptedTerms: boolean;
  setEmail: (v: string) => void;
  setPassword: (v: string) => void;
  setRepeatPassword: (v: string) => void;
  setAcceptedTerms: (v: boolean) => void;
}

export function AuthForm(props: AuthFormProps) {
  const {
    mode,
    email,
    password,
    repeatPassword,
    acceptedTerms,
    setEmail,
    setPassword,
    setRepeatPassword,
    setAcceptedTerms,
  } = props;

  return (
    <>
      <label>Email</label>
      <input value={email} onChange={(e) => setEmail(e.target.value)} />

      <label>Password</label>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {mode === "signup" && (
        <>
          <label>Repeat Password</label>
          <input
            type="password"
            value={repeatPassword}
            onChange={(e) => setRepeatPassword(e.target.value)}
          />

          <label>
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={() => setAcceptedTerms(!acceptedTerms)}
            />
            I accept the Privacy Policy & Terms
          </label>
        </>
      )}
    </>
  );
}