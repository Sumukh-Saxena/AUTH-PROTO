import React, { useState } from 'react'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import '../styles/auth.css'

function Signup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [username, setUsername] = useState('')
  const navigate = useNavigate()
  useEffect(() => {
    if (localStorage.getItem("token")) {
        navigate("/dashboard");
    }}, []);

  const handleSubmit = (e) => {
    console.log('Button clicked');

    e.preventDefault();

    if (!username || !email || !password) {
      toast.error('Please fill in all fields');
      return;
    }
    

    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    
    fetch('http://localhost:5000/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, email, password }),
    })
    .then(response => {
        return response.json().then(data => {
            if (!response.ok) {
              throw new Error(data.message || 'Registration failed');
            }
            return data;
      });
    })
    .then(data => {
      toast.success(data.message);
      navigate('/login');
    })
    .catch(error => {
      console.log(error);
      toast.error(error.message);
    });

  }

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h1>Create Account</h1>
        <p>Sign up to get started!</p>

    <form onSubmit={handleSubmit}>
      <input
      type="text"
      placeholder="Username"
      value={username}
      onChange={(e) => setUsername(e.target.value)}
      />
      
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
      
      <input
      type={showConfirmPassword ? "text" : "password"}
      placeholder="Confirm Password"
      value={confirmPassword}
      onChange={(e) => setConfirmPassword(e.target.value)}
      />

      <button
      type="button"
      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
      >
      {showConfirmPassword ? "Hide" : "Show"}
      </button>

      <button type="submit">Sign Up</button>
    </form>

    


    <p>Already have an account? <span onClick={() => navigate('/login')}>Login</span></p>



    </div>
    </div>
  )
}

export default Signup