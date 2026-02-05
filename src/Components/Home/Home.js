import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaRobot, FaFacebookF, FaInstagram, FaTwitter, FaTiktok } from "react-icons/fa";
import './Home.css';
import HomeNav from '../HomeNav/HomeNav';

import logo1 from '../../assets/b1.png';
import logo2 from '../../assets/b2.png';
import logo3 from '../../assets/b3.png';
import logo4 from '../../assets/b4.png';
import logo5 from '../../assets/b5.png';
import logo6 from '../../assets/b6.png';

import heroImage from '../../assets/c4.png';
import featureIcon1 from '../../assets/t1.png';
import featureIcon2 from '../../assets/t2.png';
import featureIcon3 from '../../assets/t3.png';

// ... imports remain the same
function Home() {
  const history = useNavigate();
  const [animateDetails, setAnimateDetails] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const detailsRef = useRef(null);

  const testimonials = [
    {
      text: "I recently visited Liyo Salon for a complete makeover, and I must say it was an amazing experience from start to finish. The staff welcomed me warmly and took the time to understand exactly what I wanted. The hairstylist suggested a style that suited my face shape perfectly, and the results were stunning. The ambiance of the salon was calming, the music was soothing, and I felt pampered the entire time. I will definitely return for my next appointment and highly recommend this place to anyone looking for professional beauty services.",
      name: "- Ishara K."
    },
    {
      text: "he spa treatment at Liyo Salon was nothing short of heavenly. From the moment I walked in, I felt relaxed and cared for. The therapists were skilled and attentive, ensuring every detail was perfect. The products they used smelled amazing and were gentle on my skin. I also appreciated the cleanliness and hygiene standards of the salon. I left feeling refreshed, rejuvenated, and completely stress-free. Truly a five-star experience!",
      name: "- Menaka D."
    },
    {
      text: "I booked a hair coloring and styling session, and I am thrilled with the results! The stylist took the time to explain the process, suggest colors that would suit me, and make sure I was comfortable throughout. They used high-quality products, and my hair feels soft and healthy even after coloring. The entire team was professional, friendly, and welcoming. I can confidently say this is the best salon experience I have ever had.",
      name: "- Nethmi S."
    },
    {
      text: "Liyo Salon is by far the best place I’ve ever visited for hair and beauty treatments. The team is extremely professional and pays attention to every detail. I tried a new haircut and a hair spa treatment, and I was amazed at how well they transformed my look. The staff listens carefully, offers useful suggestions, and makes sure you leave satisfied. I highly recommend them to anyone looking for quality salon services in a relaxing environment.",
      name: "- Shanika P."
    }
  ];

  // Intersection Observer for animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setAnimateDetails(true);
        });
      },
      { threshold: 0.3 }
    );
    if (detailsRef.current) observer.observe(detailsRef.current);
    return () => observer.disconnect();
  }, []);

  // Auto Slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <>
      <HomeNav />

      {/* Chat Bot */}
      <button className="chat-button" onClick={() => history("/admin")}>
        <FaRobot size={38} />
      </button>

      {/* Hero Section */}
      <section id='hero-section' className="hero-section">
        <img src={heroImage} alt="Hero" className="hero-img" />
        <div className="hero-overlay left-text">
          <h1>Experience the Elegance of Liyo Salon</h1>
          <p>Where Expert Care Meets Luxurious Services for a Transformative Beauty Experience in Sri Lanka.</p>
        </div>
      </section>

      {/* Logo Carousel */}
      <section className="logo-carousel">
        <div className="logo-track">
          {[logo1, logo2, logo3, logo4, logo5, logo6,
            logo1, logo2, logo3, logo4, logo5, logo6].map((logo, i) => (
            <img key={i} src={logo} alt={`Brand ${i + 1}`} />
          ))}
        </div>
      </section>

      {/* Features / Services Section */}
      <section id="services-section" className="features-section">
         <div className="feature-card">
          <img src={featureIcon2} alt="Luxury Spa" />
          <h3>Our Services</h3>
          <p>We offer a comprehensive range of beauty treatments designed to meet all your needs and exceed your expectations. Our expert team, is dedicated to providing you with an exceptional experience, using the latest techniques and top-quality products. Whether you're looking for a refreshing new look or a relaxing retreat, we have the perfect solution to enhance your natural beauty and boost your confidence. Experience the epitome of beauty at Liyo Salon, where your satisfaction is our top priority.</p>
        </div>
        <div className="feature-card">
          <img src={featureIcon1} alt="Hair Styling" />
          <h3>Professional Stylists</h3>
          <p>At Liyo Salon, our talented team is the heart of our success. Led by the visionary Dhanushka Chathuranga, our professionals are dedicated to delivering exceptional beauty services. Each team member brings a wealth of experience and a passion for excellence, ensuring you receive personalized care and outstanding results. We take pride in our friendly, skilled staff who are here to make your salon experience unforgettable.</p>
        </div>
        <div className="feature-card">
          <img src={featureIcon3} alt="Quality Products" />
          <h3>Quality Products</h3>
          <p>Discover the finest selection of beauty products at Liyo Salon, carefully curated to ensure you achieve salon-quality results at home. Our range includes top-tier brands and exclusive items that cater to all your hair, skin, and beauty needs. Each product is chosen for its superior quality and effectiveness, helping you maintain and enhance your natural beauty between visits.</p>
        </div>
      </section>

      {/* Why Choose Us / About Section */}
      <section id="about-section" className={`details-section ${animateDetails ? 'animate-pop' : ''}`} ref={detailsRef}>
        <h2>Why Choose Glow & Glamour?</h2>
        <div className="details-container">
          <div className="detail-box">
            <h4>✨ Personalized Care</h4>
            <p>Every treatment is customized to your unique beauty goals and lifestyle.</p>
          </div>
          <div className="detail-box">
            <h4>🌿 Premium Products</h4>
            <p>We only use skin-friendly, eco-conscious products for safe pampering.</p>
          </div>
          <div className="detail-box">
            <h4>💆‍♀️ Relaxing Ambience</h4>
            <p>Step into a soothing space that refreshes your mind and spirit instantly.</p>
          </div>
        </div>
      </section>

      {/* Testimonials Slider */}
      <section id="products-section" className="testimonials-section">
        <h2>What Our Clients Say</h2>
        <div className="testimonial-slider">
          <div
            className="testimonial-track"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {testimonials.map((item, index) => (
              <div className="testimonial-card" key={index}>
                <p>"{item.text}"</p>
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="testimonial-dots">
          {testimonials.map((_, index) => (
            <span
              key={index}
              className={currentSlide === index ? "dot active" : "dot"}
              onClick={() => setCurrentSlide(index)}
            ></span>
          ))}
        </div>
      </section>

      {/* Modern Footer */}
      <footer className="modern-home-footer">
        <div className="footer-grid">
          <div className="footer-column">
            <h4>About Us</h4>
            <p>Glow & Glamour Salon is your destination for luxury beauty care — where style, relaxation, and confidence meet.</p>
          </div>
          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/services">Our Services</a></li>
              <li><a href="/login">Book Appointment</a></li>
              <li><a href="/contact">Contact Us</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Contact</h4>
            <p>45 Queen’s Street, Colombo</p>
            <p>Phone: +94 71 456 7890</p>
            <p>Email: info@glowglamour.com</p>
          </div>
          <div className="footer-column">
            <h4>Follow Us</h4>
            <div className="social-icons">
              <a href="#"><FaFacebookF /></a>
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaTwitter /></a>
              <a href="#"><FaTiktok /></a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 All Rights Reserved @ Liyo Salon | Designed & Developed by Amod Indupa </p>
        </div>
      </footer>
    </>
  );
}

export default Home;
