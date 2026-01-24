import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { logout } from "../../pages/profile/hooks/logout";

const AutoLogout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const doLogout = async () => {
      if (location.pathname === "/" && localStorage.getItem("token")) {
        await logout();
        navigate("/");
      }
    };
    doLogout();
  }, [location.pathname, navigate]);

  return null;
};

export default AutoLogout;
