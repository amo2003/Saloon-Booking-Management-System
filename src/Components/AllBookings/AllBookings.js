import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AllBookings.css";

function AllBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:9090/bookings")
      .then((response) => {
        setBookings(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching bookings:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="booking-loading">Loading bookings...</p>;
  }

  return (
    <div className="allbookings-container">
      <h2 className="allbookings-title">All Salon Bookings</h2>
      {bookings.length === 0 ? (
        <p className="booking-empty">No bookings found.</p>
      ) : (
        <table className="booking-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Date</th>
              <th>Time Slot</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id}>
                <td>{b.name}</td>
                <td>{b.phone}</td>
                <td>{b.date}</td>
                <td>{b.timeSlot}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AllBookings;
