import { Outlet } from "react-router-dom";
import Header from "../../pages/header";
import Footer from "../../pages/footer";
import "./MainLayout.css";

const MainLayout = () => {
  return (
    <div className="layout">
      <Header />

      <div className="main-content">
        <Outlet />
      </div>

      <Footer />
    </div>
  );
};

export default MainLayout;
