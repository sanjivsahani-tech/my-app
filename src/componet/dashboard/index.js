import React from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const handleLogOut = () => {
    localStorage.removeItem("token");
    navigate("/");
  };
  return (
    <div>
      <button type="button" class="btn btn-danger" onClick={handleLogOut}>
        log Out
      </button>
    </div>
  );
};

export default Dashboard;
