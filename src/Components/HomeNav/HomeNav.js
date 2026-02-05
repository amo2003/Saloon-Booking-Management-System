import React from "react";
import { useNavigate } from "react-router-dom";
import "./HomeNav.css";
import logoImg from "../../assets/liyo_logo.png";

function HomeNav() {
  const navigate = useNavigate();

  const scrollToSection = (id) => {
  const section = document.getElementById(id);

  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  } else {
    // If the section is not on the current page, first navigate to home
    navigate("/", { replace: false });

    // Wait a tiny bit for the DOM to update, then scroll
    setTimeout(() => {
      const sectionAfterNav = document.getElementById(id);
      if (sectionAfterNav) {
        sectionAfterNav.scrollIntoView({ behavior: "smooth" });
      }
    }, 100); // 100ms delay is usually enough
  }
};


  // Navigate to the user's latest booking profile
  const goToMyBooking = async () => {
    try {
      const userId = localStorage.getItem("userId"); // get logged-in user ID
      if (!userId) {
        alert("Please log in first.");
        navigate("/login");
        return;
      }

      // Fetch all bookings for this user
      const response = await fetch(`http://localhost:9090/bookings?userId=${userId}`);
      const bookings = await response.json();

      if (bookings.length === 0) {
        alert("No bookings found for your account.");
        return;
      }

      // Navigate to the latest booking
      const latestBooking = bookings[bookings.length - 1];
      navigate(`/booking/${latestBooking.id}`);
    } catch (error) {
      console.error("Error fetching bookings:", error);
      alert("Failed to load your booking.");
    }
  };


  return (
    <nav className="navbar">
      <div className="navbar-left" onClick={() => navigate("/")}>
        <img src={logoImg} alt="Logo" className="navbar-logo" />
      </div> 

      <div className="navbar-center">
        <ul className="nav-links">
          <li><button onClick={() => scrollToSection("hero-section")}>HOME</button></li>
          <li><button onClick={() => scrollToSection("services-section")}>SERVICES</button></li>
          <li><button onClick={() => scrollToSection("about-section")}>ABOUT</button></li>
          <li><button onClick={() => scrollToSection("services-section")}>PRODUCTS</button></li>
          <li><button onClick={() => navigate("/contact")}>CONTACT</button></li>
        </ul>
      </div>

      <div className="navbar-right">
        <button className="nav-btn" onClick={() => navigate("/login")}>Book</button>
        <button className="nav-btn" onClick={() => navigate("/profile")}>Profile</button>
        <button className="nav-btn" onClick={goToMyBooking}>My Booking</button> 
      </div>
    </nav>
  );
}

export default HomeNav;
