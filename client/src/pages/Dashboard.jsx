import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/auth.css';

function Dashboard() {

    const navigate = useNavigate();

    const handleLogout = () => {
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