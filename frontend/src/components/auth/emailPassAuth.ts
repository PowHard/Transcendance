export const validateEmail = (email: string) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// export const validatePassword = (password: string) => {
//   return {
//     length: password.length >= 6,
//     letter: /[A-Za-z]/.test(password),
//     number: /\d/.test(password),
//   };
// };
