import { Route, Routes } from "react-router-dom";
import ProtectedRoutes from "./ProtectedRoutes";
import MainLayout from "../componet/mainLayout";
import Dashboard from "../pages/dashboard";
import Product from "../pages/product";
import Catogery from "../pages/catogery";
import Setting from "../pages/setting";
import Login from "../pages/login";
import Signup from "../pages/signup";

const Approutes = () => {
  return (
    <Routes>
      {/* with Outh routes  */}
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/*  with auth rouutes  */}
    
      <Route element={<ProtectedRoutes />}>
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/product" element={<Product />} />
          <Route path="/category" element={<Catogery />} />
          <Route path="/setting" element={<Setting />} />
        </Route>
      </Route>
    </Routes>
  );
};
export default Approutes ;
