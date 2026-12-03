import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import API from "../component/api";
import {jwtDecode} from "jwt-decode"

function Login() {
  const navigate = useNavigate();
  const [formdata, setformdata] = useState({
    id: "",
    email: "",
    password: ""
  });

  function handle(e) {
    setformdata({
      ...formdata,
      [e.target.name]: e.target.value
    });
  }

  async function pred(e) {
    e.preventDefault();
    try {
      const response = await API.post("/api/auth/login", {
        id: formdata.id,
        email: formdata.email,
        password: formdata.password
      });
      if (response.data.success === true) {
        localStorage.setItem("token",response.data.token)
        const decode=jwtDecode(response.data.token)
        if (formdata.id.startsWith("W-")) {
          alert("Worker Login Successful");
          navigate("/worker", {
            state: {
              ...response.data.user,
              id: formdata.id
            }
          });
        } 
      else if (formdata.id.startsWith("A-")) {
        alert("Admin Login Successful");
        navigate("/admin", {
          state: {
            ...response.data.user,
            id: formdata.id
          }
        });
      }
      else {
        alert("Invalid ID");
      }
    }
  }catch (error) {
    alert(error.response?.data?.message);
    console.log(error.response?.data);
  }
}

  return (
    <div className="login-container" id="logindiv">
        <center><h1>SITEFLOW</h1></center>
        <center><h2>Construction Site Management</h2></center>
        <br></br>

        <form onSubmit={pred}>
            <label>ID:</label>
            <input type="text" placeholder="Enter the ID:" name="id"value={formdata.id} onChange={handle}/><br></br>
            <label>Email:</label>
            <input type="email" placeholder="Enter the Email:" required name="email" value={formdata.email} onChange={handle} /> <br></br>
            <label>Password:</label>
            <input type="password" placeholder="Enter the Password"  required  name="password" value={formdata.password} onChange={handle} /> <br></br>
            <br></br>
            <center><button id="sub" type="submit">SUBMIT</button></center>
        </form>

    </div>
  );
}

export default Login;
