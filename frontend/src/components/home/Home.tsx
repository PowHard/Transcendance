import FloatingBackground from "../../pages/landpage/FloatingBackground";
import TopBar from "../../pages/landpage/TopBar";
import { Outlet } from "react-router-dom";

// Home.tsx
const Home = () => {
  return (
    <>
      <TopBar />
      <FloatingBackground />
      <Outlet />
    </>
  );
};

export default Home;
