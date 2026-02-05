import React from 'react';
import { Routes, Route } from "react-router-dom";
import Home from './Components/Home/Home';
import AddItem from './Components/AddItem/AddItem';
import DisplayItem from './Components/DisplayItem/DisplayItem';
import UpdateItem from './Components/UpdateItem/UpdateItem';
import Register from './Components/Register/Register';
import Login from './Components/Login/Login';
import Profile from './Components/UserProfile/UserProfile';
import UpdateProfile from './Components/UpdateProfile/UpdateProfile';
import HomeNav from './Components/HomeNav/HomeNav';
import Allusers from './Components/DisplayUsers/DisplayUsers';
import BookingForm from './Components/BookingForm/BookingForm';
import AllBookings from './Components/AllBookings/AllBookings';
import MyBookingProfile from './Components/MyBookingProfile/MyBookingProfile';
import ContactPage from './Components/ContactPage/ContactPage';
import AdminDashboard from './Components/AdminDashboard/AdminDashboard';
 

function App() {
  return (
    <div>
      <React.Fragment>


        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/homenav" element={<HomeNav />} />
          <Route path="/add-item" element={<AddItem />} />
          <Route path="/display-item" element={<DisplayItem />} /> 
          <Route path="/updateitem/:id" element={<UpdateItem />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/updateprofile/:id" element={<UpdateProfile />} />
          <Route path="/allusers" element={<Allusers/>} />
          <Route path="/book" element={<BookingForm/>} />
           <Route path="/allbookings" element={<AllBookings />} />
          <Route path="/booking/:id" element={<MyBookingProfile />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminDashboard />} />



        



        </Routes>

        
      </React.Fragment>
      
    </div>
  );
}

export default App;
