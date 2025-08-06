import React from "react";
import { getUser, logoutUser } from "../utils/auth";
import { useNavigate } from "react-router";

const Dashboard = () => {
    const user = getUser();
    const navigate = useNavigate();

    const handleLogout = () => {
        logoutUser();
        navigate("/login");
    }

    return (
        <div className="dashboard">
            <h1>Welcome {user?.name}</h1>
            <p>Email: {user?.email}</p>
            <button onClick={handleLogout}>Logout</button>

        </div>
    )
};

export default Dashboard;