import React from 'react';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/auth.css';

function Dashboard() {

    const navigate = useNavigate();

    useEffect(() => {
    const token = localStorage.getItem("token");

        if (!token) {
            navigate("/login");
        }
    }, []);

    useEffect(() => {

    const token = localStorage.getItem("token");

    fetch("http://localhost:5000/auth/profile", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
    .then(res => res.json())
    .then(data => {
        console.log(data);
    });

}, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate('/login');
    };

    return (
        <div className="dashboard-container">

            <div className="dashboard-card">

                <h1>AUTH PROTO</h1>

                <h2>Welcome Back 👋</h2>

                <p>
                    Authentication Successful.
                </p>

                <div className="dashboard-info">

                    <div className="info-row">
                        <span>Email</span>
                        <strong>demo@gmail.com</strong>
                    </div>

                    <div className="info-row">
                        <span>Status</span>
                        <strong className="status-success">
                            Logged In
                        </strong>
                    </div>

                </div>

                <button onClick={handleLogout}>
                    Logout
                </button>

            </div>

        </div>
    );
}

export default Dashboard;