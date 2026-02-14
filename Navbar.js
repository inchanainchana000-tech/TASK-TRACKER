import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ background: "#222", padding: "12px" }}>
      <Link to="/" style={link}>Home</Link>
      <Link to="/about" style={link}>About</Link>
      <Link to="/contact" style={link}>Contact</Link>
      <Link to="/login" style={link}>Login</Link>
      <Link to="/admin-register" style={link}>Admin Register</Link>
      <Link to="/reports" style={link}>Reports</Link>
      <Link to="/tasks" style={link}>Task List</Link>
      <Link to="/assign-task" style={link}>Assign Task</Link>
      <Link to="/dashboard" style={link}>Dashboard</Link>
    </nav>
  );
}

const link = {
  color: "white",
  marginRight: "15px",
  textDecoration: "none",
  fontWeight: "bold"
};

export default Navbar;
