import { useState } from "react"
import { Link, useNavigate } from "react-router";
import { saveUser } from "../utils/auth";


const Login = () => {
    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const navigate = useNavigate();

    const handleChange = (e) => setForm({...form, [e.target.name]: e.target.value});

    const handleSubmit = (e) => {
      e.preventDefault();
      const users = JSON.parse(localStorage.getItem("users")) || [];

      const user = users.find((u) => u.email === form.email && u.password === form.password);

      if(user){
        saveUser(user);
        alert("Login Successful");
        navigate("/dashboard");
      } else {
        alert("Invalid Credentials"); 
      }

    }

    return (
      <div>
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
            required
          />

          <input
            name="password"
            placeholder="Password"
            type="password"
            onChange={handleChange}
            required
          />

          <button type="submit">Login</button>
        </form>
        <p style={{ marginTop: "15px" }}>
          Not registered yet?{" "}
          <Link to="/register">
            <strong>Register here</strong>
          </Link>
        </p>
      </div>
    );


};

export default Login;