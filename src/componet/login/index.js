import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import swal from 'sweetalert'; 

const Login = () => {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password,setPassword] = useState('')

    let localData = localStorage.getItem('creds')
    let loginData = JSON.parse(localData)
   
function generate15DigitToken() {
  const array = new Uint32Array(1);
  window.crypto.getRandomValues(array);
  return (array[0] % 10**15).toString().padStart(15, '0');
}  

    const handleLogin = ()=>{
   
      if(loginData.Email === email && loginData.Password === password){
        swal('Log In successfully')
        let token = generate15DigitToken()
        localStorage.setItem('token' ,token)
        navigate('/dashboard')
      }else{
        swal('Invalid Creds')
      }
    }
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
                onChange={(e)=>setEmail(e.target.value)}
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
                onChange={(e)=>setPassword(e.target.value)}
              />
            </div>
            <button type="button" class="btn btn-primary" onClick={handleLogin}>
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
