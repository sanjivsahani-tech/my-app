import React from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const navigate = useNavigate()
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
      className="py-5"
    >
      <div className="card p-5">
        <div>
          <h1>Login</h1>
        </div>
        <div>
          <div className="py-4">
            <div className="mb-3"></div>
            <div className="mb-3">
              <label for="exampleFormControlInput1" className="form-label">
                Email address
              </label>
              <input
                type="email"
                className="form-control"
                id="exampleFormControlInput1"
                placeholder="name@example.com"
              />
            </div>
            <div className="mb-3">
              <label for="exampleFormControlInput1" className="form-label">
                Password
              </label>
              <input
                type="password"
                className="form-control"
                id="exampleFormControlInput1"
                placeholder="name@example.com"
              />
            </div>
            <button type="button" class="btn btn-primary">
              Login
            </button>
            <button type="button" class="btn btn-link" onClick={()=>navigate('/signup')}>
              don't have an account signup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
