import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <button className="home navbtn">Home</button>
      <button className="about navbtn">About Us</button>
      <button className="connect navbtn">Contact Us</button>
      <button className="services navbtn">Services</button>
    </nav>
  );
};

export default Navbar;