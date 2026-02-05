import React from 'react';
import './Login.css';
import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import "../Login/Login.css";

function Login() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();

    const onSubmit = async (e) => {
        e.preventDefault();
        const loginDetails = { email, password };

        try {
            const response = await axios.post("http://localhost:9090/login", loginDetails);
            if(response.data.id) {
                localStorage.setItem('userId', response.data.id);
                alert("Login Successful");
                navigate("/book");
            } else {
                alert("Invalid Credentials");
            }
        } catch (error) {
            console.error('Invalid Credentials', error);
            window.location.reload();
        };
    };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Welcome Back</h2>
        <form onSubmit={onSubmit} className="login-form">

            <label htmlFor="email">Email</label>
            <input 
                type="email" 
                id="email" 
                name='email' 
                onChange={(e) => setEmail(e.target.value)} 
                value={email}  
                placeholder="Enter your email"
                required
            />

            <label htmlFor="password">Password</label>
            <input 
                type="password" 
                id="password" 
                name='password' 
                onChange={(e) => setPassword(e.target.value)} 
                value={password}  
                placeholder="Enter your password"
                required
            />

            <button type="submit" className="login-button">Login</button>
        </form>
        <p className="register-link">
          Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
