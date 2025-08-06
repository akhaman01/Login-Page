import React, { useState } from "react";
import { useNavigate } from "react-router";
const Register = () => {
    const navigate = useNavigate();

    const [form, setForm] = useState({name: "", email: "", password: ""});

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const isUserExist = users.find((u) => u.email === form.email);

        if(isUserExist){
            alert("User already exists. Please Login");
            navigate("/login");
            return;
        }

        users.push(form);
        localStorage.setItem("users", JSON.stringify(users));
        alert("Registered successfully");
        navigate("/login");
    }

    return (
        <div className="form-container">

            <h2>Create Account</h2>

            <form onSubmit={handleSubmit}>
                <input name="name" 
                placeholder="Name"
                onChange={handleChange} required 
                /> 

                <input name="email"
                placeholder="Email"
                onChange={handleChange} required 
                />
                
                <input name="password"
                placeholder="Password"
                type="password"
                onChange={handleChange}  required
                />

                <button type="submit">Register</button>

            </form>

        </div>
    )
};

export default Register;