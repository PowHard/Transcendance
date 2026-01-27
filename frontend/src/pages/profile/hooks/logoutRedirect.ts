import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

export const logoutRedirect = () => {
  const location = useLocation();
  const prevLocation = useRef(location.pathname);

  // console.log(location.pathname);

  //when the user is in /profile and the user goes to /landpage, we logout the session
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (prevLocation.current === "/profile" && location.pathname === "/") {
      if (token) {
        fetch("/api/auth/logout", {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
        }).catch(console.error);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      }
    }

    prevLocation.current = location.pathname;
  }, [location.pathname]);
};
