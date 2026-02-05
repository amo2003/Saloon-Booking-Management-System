import React, { useState, useEffect as userEffect } from 'react';
import './UserProfile.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function UserProfile() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const navigate = useNavigate();
    
    userEffect(() => {
        const userId = localStorage.getItem('userId');
        if(!userId) {
            setError("No user logged in");
            setLoading(false);
            return;
        }

        axios.get(`http://localhost:9090/user/${userId}`)
            .then(response => {
                setUser(response.data);
                setLoading(false);
            })
            .catch(error => {
                setError("Failed to fetch user details");
                setLoading(false);
            });
    }, []);

    if(loading) return <p className="userprofile-loading">Loading...</p>;
    if(error) return <p className="userprofile-error">{error}</p>;

    const UpdateNavigate = (id) => {
        navigate(`/updateprofile/${id}`);
    }

    const BookingNavigate = () => {
        navigate("/book"); // your booking route
    }

    // Logout function
    const logout = async () => {
        try {
            await axios.post("http://localhost:9090/logout"); // call backend logout
            localStorage.removeItem('userId'); // clear frontend session
            alert("Logged out successfully");
            navigate("/");
        } catch (error) {
            console.error("Logout failed:", error);
            alert("Failed to logout");
        }
    }

    const deleteAccount = async () => {
        const confirmation = window.confirm("Are you sure you want to delete your account?");
        if(confirmation) {
            try {
                await axios.delete(`http://localhost:9090/user/${user.id}`);
                alert("Account Deleted Successfully");
                localStorage.removeItem('userId');
                navigate("/register");
            } catch (error) {
                console.error("Error deleting account:", error);
                alert("Failed to delete account");
            }
        }
    };

    return (
        <div className="userprofile-container">
            <div className="userprofile-card">
                <h2 className="userprofile-title">User Profile</h2>

                <div className="userprofile-info">
                    <p><strong>Name:</strong> {user.fullname}</p>
                    <p><strong>Email:</strong> {user.email}</p>
                    <p><strong>Password:</strong> {user.password}</p>
                    <p><strong>Phone:</strong> {user.phone}</p>

                    <div className="userprofile-buttons">
                        <button className="update-btn" onClick={() => UpdateNavigate(user.id)}>Update Profile</button>
                        <button className="delete-btn" onClick={deleteAccount}>Delete Profile</button>
                        <button className="booking-btn" onClick={BookingNavigate}>Go to Booking</button>
                        <button className="logout-btn" onClick={logout}>Logout</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default UserProfile;
