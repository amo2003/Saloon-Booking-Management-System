import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./BookingForm.css";

function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    timeSlot: ""
  });

  const [availableSlots, setAvailableSlots] = useState([]);
  const [bookedSlots, setBookedSlots] = useState([]);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  // Fetch booked slots when date changes
  useEffect(() => {
    if (formData.date) {
      axios
        .get(`http://localhost:9090/bookings?date=${formData.date}`)
        .then((res) => {
          const booked = res.data.map((b) => b.timeSlot);
          setBookedSlots(booked);
        })
        .catch((err) => console.error(err));
    }
  }, [formData.date]);

  // Generate time slots (8 AM - 7 PM)
  useEffect(() => {
    const slots = [];
    for (let hour = 8; hour < 19; hour++) {
      const start = `${hour}:00`;
      const end = `${hour + 1}:00`;
      slots.push(`${start} - ${end}`);
    }
    setAvailableSlots(slots);
  }, []);

  // Handle input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit booking
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:9090/bookings", formData);

      // response.data contains the message from backend
      // After booking, fetch the latest booking to get its ID
      const allBookings = await axios.get(`http://localhost:9090/bookings?date=${formData.date}`);
      const latestBooking = allBookings.data.find(
        (b) => b.timeSlot === formData.timeSlot && b.name === formData.name
      );

      if (latestBooking) {
        // Navigate to booking profile page using ID
        alert('Booking Success!')
        navigate(`/booking/${latestBooking.id}`);
      } else {
        setMessage("✅ Booking successful, but could not fetch booking ID.");
      }

      setFormData({ name: "", phone: "", date: "", timeSlot: "" });
    } catch (error) {
      if (error.response && error.response.status === 409) {
        setMessage("❌ This slot is already booked. Try another one!");
      } else {
        setMessage("⚠️ Error booking appointment.");
      }
    }
  };

  return (
    <div className="booking-container">
      <form className="booking-card" onSubmit={handleSubmit}>
        <h2 className="booking-title">Salon Appointment Booking</h2>

        {message && <p className="booking-message">{message}</p>}

        <label>Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Phone Number</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <label>Select Date</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        {formData.date && (
          <>
            <label>Select Time Slot</label>
            <div className="slot-container">
              {availableSlots.map((slot, index) => (
                <button
                  type="button"
                  key={index}
                  className={`slot-btn ${
                    bookedSlots.includes(slot) ? "booked" : ""
                  } ${formData.timeSlot === slot ? "selected" : ""}`}
                  disabled={bookedSlots.includes(slot)}
                  onClick={() => setFormData({ ...formData, timeSlot: slot })}
                >
                  {slot}
                </button>
              ))}
            </div>
          </>
        )}

        <button type="submit" className="submit-btn">
          Book Appointment
        </button>
      </form>
    </div>
  );
}

export default BookingForm;
