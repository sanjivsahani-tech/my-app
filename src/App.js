import React from "react";
import Login from "./pages/login";
import Signup from "./pages/signup";
import { Route, Routes } from "react-router-dom";
import Dashboard from "./pages/dashboard";
import Approutes from "./routes/Approutes";

const App = () => {
  return (
    <div>
      <Approutes/>
      {/* <Route path="/dashboard" element {<Dashboard/>}>  </Route>                    */}
    </div>
  );
};

export default App;
