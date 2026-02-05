import React, { useEffect, useState } from "react";
import axios from "axios";
//import './Users.css';

function Users() {
    const [users, setUsers] = useState([]);

    // Fetch all users from backend
    const fetchUsers = async () => {
        try {
            const response = await axios.get("http://localhost:9090/user");
            setUsers(response.data);
        } catch (error) {
            console.error("Error fetching users:", error);
            alert("Failed to fetch users.");
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    // Delete user
    const deleteUser = async (id) => {
        if(window.confirm("Are you sure you want to delete this user?")) {
            try {
                await axios.delete(`http://localhost:9090/user/${id}`);
                setUsers(users.filter(user => user.id !== id)); // Remove from state
            } catch (error) {
                console.error("Error deleting user:", error);
                alert("Failed to delete user.");
            }
        }
    };

    return (
        <div className="users-container">
            <h2 className="users-title">All Users</h2>
            <table className="users-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Full Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(user => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.fullname}</td>
                            <td>{user.email}</td>
                            <td>{user.phone}</td>
                            <td>
                                <button className="delete-btn" onClick={() => deleteUser(user.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Users;
