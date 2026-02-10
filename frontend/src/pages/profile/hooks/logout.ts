export const logout = async () => {
  const token = localStorage.getItem("token");

  if (token) {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    } catch (err) {
      console.error("Logout request failed", err);
    }
  }

  localStorage.removeItem("user");
  localStorage.removeItem("token");
};
