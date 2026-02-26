import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();
  const [name, setName] = useState();
  const [email, setEmail] = useState();
  const [password, SetPassword] = useState();

  const handleSignup = () => {
    let signUpData = {
      Name: name,
      Email: email,
      Password: password,
    };
    console.log("signupData", signUpData);
    let localData = JSON.stringify(signUpData);
    localStorage.setItem("creds", localData);
    navigate("/");
  };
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
          <h1>Sign Up</h1>
        </div>
        <div>
          <div className="">
            <div className="mb-3">
              <label for="exampleFormControlInput1" className="form-label">
                Name
              </label>
              <input
                type="text"
                className="form-control"
                id="exampleFormControlInput1"
                placeholder="name@example.com"
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label for="exampleFormControlInput1" className="form-label">
                Email address
              </label>
              <input
                type="email"
                className="form-control"
                id="exampleFormControlInput1"
                placeholder="name@example.com"
                onChange={(e) => setEmail(e.target.value)}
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
                onChange={(e) => SetPassword(e.target.value)}
              />
            </div>
            <button
              type="button"
              class="btn btn-primary"
              onClick={handleSignup}
            >
              Signup
            </button>
            <button
              type="button"
              class="btn btn-link"
              onClick={() => navigate("/")}
            >
              already have an account Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
