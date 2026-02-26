import { Navigate, Outlet } from "react-router-dom";
import { isAUth } from "../utils";

const ProtectedRoutes = () => {
  return isAUth() ? <Outlet /> : <Navigate to={"/"} />;
};

export default ProtectedRoutes;

 
