import logo1 from "../assets/images/logo1.png";
import { useState } from "react";
import {useNavigate} from "react-router-dom";
import "../index.css";
const Login=()=>{
    const [user, setUser] = useState({
      email: "",
      password: "",
    });
    const navigate=useNavigate();
    const handleChange = (e) => {
      let name=e.target.name;
      let value=e.target.value;
  
      setUser({ ...user, [name]: value });
    };
    const handleSubmit = async(e) => {
      e.preventDefault();
      try{
        const response=await fetch("http://localhost:5000/api/auth/login",
          {
            method: "POST",
            headers:{
              "Content-Type": "application/json",
            },
            body:JSON.stringify(user),
          });
          if(response.ok){
        setUser({email: "", password: ""});
        alert("Login Successfully");
        navigate("/");
      }
      }
      catch(err){
        console.log(err);
      }
    }
    return(
    <section>
        <main>
          <div className="register-containter grid">
          <div className="left-image">
          <img src={logo1} alt="fil the login"/>
          </div>
           <div className="right-form">
             <h1>Login</h1>
             <div className="form">
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input type="email"  onChange={handleChange} id="email" value={user.email} name="email" placeholder="Enter the email"/>
                </div>
                <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <input type="password" id="password" onChange={handleChange} value={user.password}   name="password" placeholder="Enter the password" />
                </div>
                  <div className="btn">
                <button type="submit">Login</button>
                </div>
              </form>
             </div>
           </div>
          </div>
        </main>
       </section>
)};
export default Login;