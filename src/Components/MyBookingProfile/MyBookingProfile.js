import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./MyBookingProfile.css";

function BookingProfile() {
  const { id } = useParams(); // get booking id from route
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Fetch booking details by ID
    axios
      .get(`http://localhost:9090/bookings/${id}`)
      .then((res) => {
        setBooking(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Booking not found or an error occurred.");
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p className="bookingprofile-loading">Loading...</p>;
  if (error) return <p className="bookingprofile-error">{error}</p>;

  return (
    <div className="bookingprofile-container">
      <div className="bookingprofile-card">
        <h2 className="bookingprofile-title">Booking Details</h2>
        <div className="bookingprofile-info">
          <p><strong>Name:</strong> {booking.name}</p>
          <p><strong>Phone:</strong> {booking.phone}</p>
          <p><strong>Date:</strong> {booking.date}</p>
          <p><strong>Time Slot:</strong> {booking.timeSlot}</p>
        </div>
        <button
          className="back-btn"
          onClick={() => navigate("/")}
        >
          Back to Home Page
        </button>
      </div>
    </div>
  );
}

export default BookingProfile;
