import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import "./Register.css";

function Register() {
    const navigate = useNavigate();
    const [user, setUser] = useState({
        fullname: "",
        email: "",
        password: "",
        phone: ""
    });

    const { fullname, email, password, phone } = user;

    const onInputChange = e => {
        setUser({ ...user, [e.target.name]: e.target.value });
    };

    const onSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.get(`http://localhost:9090/checkEmail?email=${email}`);
            if (response.data) {
                alert("Email already exists");
            } else {
                await axios.post("http://localhost:9090/user", user);
                alert("Registered Successfully");
                navigate("/login");
            }
        } catch (error) {
            console.error('Registration error', error);
            alert("Something went wrong. Please try again.");
        }
    };

    return (
        <div className="register-container">
            <div className="register-card">
                <h2 className="register-title">Create Account</h2>
                <form className="register-form" onSubmit={onSubmit}>

                    <label htmlFor="fullname">Username</label>
                    <input 
                        type="text" 
                        id="fullname" 
                        name="fullname" 
                        value={fullname} 
                        onChange={onInputChange} 
                        placeholder="Enter your username"
                        required
                    />

                    <label htmlFor="email">Email</label>
                    <input 
                        type="email" 
                        id="email" 
                        name="email" 
                        value={email} 
                        onChange={onInputChange} 
                        placeholder="Enter your email"
                        required
                    />

                    <label htmlFor="password">Password</label>
                    <input 
                        type="password" 
                        id="password" 
                        name="password" 
                        value={password} 
                        onChange={onInputChange} 
                        placeholder="Enter your password"
                        required
                    />

                    <label htmlFor="phone">Phone</label>
                    <input 
                        type="text" 
                        id="phone" 
                        name="phone" 
                        value={phone} 
                        onChange={onInputChange} 
                        placeholder="Enter your phone number"
                        required
                    />

                    <button type="submit" className="register-button">Register</button>
                </form>
                <p className="register-link">
                    Already have an account? <Link to="/allusers">Login here</Link>
                </p>
            </div>
        </div>
    );
}

export default Register;
