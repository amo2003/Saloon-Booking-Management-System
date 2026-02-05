import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "./UpdateProfile.css";

function UpdateProfile() {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    phone: ""
  });
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`http://localhost:9090/user/${id}`);
        const itemData = response.data;
        setFormData({
          fullname: itemData.fullname || "",
          email: itemData.email || "",
          password: itemData.password || "",
          phone: itemData.phone || ""
        });
      } catch (error) {
        console.error("Error fetching item data:", error);
      }
    };

    fetchData();
  }, [id]);

  const onInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:9090/user/${id}`, formData);
      alert("Profile Updated Successfully");
      navigate("/profile");
    } catch (error) {
      console.error("Error updating profile:", error);
    }
  };

  

  return (
    <div className="update-profile-container">
      <h2>Update Profile</h2>
      <form onSubmit={onSubmit}>
        <label htmlFor="fullname">Username:</label>
        <input
          type="text"
          id="fullname"
          name="fullname"
          onChange={onInputChange}
          value={formData.fullname}
          required
        />
        <br />

        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          name="email"
          onChange={onInputChange}
          value={formData.email}
        />
        <br />

        <label htmlFor="password">Password:</label>
        <input
          type="password"
          id="password"
          name="password"
          onChange={onInputChange}
          value={formData.password}
        />
        <br />

        <label htmlFor="phone">Phone:</label>
        <input
          type="text"
          id="phone"
          name="phone"
          onChange={onInputChange}
          value={formData.phone}
        />
        <br />

        <button type="submit">Update</button>
       
      </form>
    </div>
  );
}

export default UpdateProfile;
