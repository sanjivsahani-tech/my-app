import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Header.css";

const Header = () => {
  const navigate = useNavigate();

  const handleLogOut = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <header className="header">
      <div className="logo">
        <Link to="/">MyLogo</Link>
      </div>

      <nav className="nav-links">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/product">Product</Link>
        <Link to="/category">Category</Link>
        <Link to="/setting">Setting</Link>
      </nav>

      <button className="logout-btn" onClick={handleLogOut}>
        Logout
      </button>
    </header>
  );
};

export default Header;