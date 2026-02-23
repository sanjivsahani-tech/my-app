import React from "react";
import Login from "./componet/login";
import Signup from "./componet/signup";
import { Route, Routes } from "react-router-dom";
import Dashboard from "./componet/dashboard";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
      {/* <Route path="/dashboard" element {<Dashboard/>}>  </Route>                    */}
    </div>
  );
};

export default App;
