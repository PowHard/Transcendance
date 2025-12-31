export function validateEmail(email: string): boolean {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

export function validatePassword(password: string): boolean {
  // at least 6 chars, one number
  const regex = /^(?=.*\d).{6,}$/;
  return regex.test(password);
}