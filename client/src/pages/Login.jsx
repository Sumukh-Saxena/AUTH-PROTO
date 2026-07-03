import React from 'react'
import {useState} from 'react'
import  {useNavigate} from 'react-router-dom'
import { useEffect } from 'react'
import  {toast}  from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import '../styles/auth.css'

function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate()

    useEffect(() => {
    if (localStorage.getItem("token")) {
        navigate("/dashboard");
    }}, []);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!email || !password) {
            toast.error('Please fill in all fields');
            return;
        }

        
        fetch('http://localhost:5000/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        })
        .then(response => response.json())
        .then(data => {
            if (data.token) {
                localStorage.setItem('token', data.token);
                toast.success('Login successful');
                navigate('/dashboard');
            } else {
                toast.error(data.message || 'Login failed');
            }
        })
        .catch(error => {
            toast.error('An error occurred during login');
        });
    }

    return (
        <div className="login-container">
            <div className="login-card">
                <h1>Login</h1>
                <p>Welcome back! Please login to your account.</p>

                <form onSubmit={handleSubmit}>
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                    >
                    {showPassword ? "Hide" : "Show"}
                    </button>

                    <button type="submit">Login</button>
                </form>

                <p>Don't have an account? <span onClick={() => navigate('/signup')}>Sign Up</span></p>
            </div>
        </div>
    );

}

export default Login
