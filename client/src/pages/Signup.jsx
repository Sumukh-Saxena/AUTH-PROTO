import React, { useState } from 'react'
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
  const [name, setName] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      toast.error('Please fill in all fields');
      return;
    }
    

    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    
    else {
      toast.success('Account created successfully');
      console.log({
        name,
        email,
        password
    });
    }

  }

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h1>Create Account</h1>
        <p>Sign up to get started!</p>

    <form onSubmit={handleSubmit}>
      <input
      type="text"
      placeholder="Name"
      value={name}
      onChange={(e) => setName(e.target.value)}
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