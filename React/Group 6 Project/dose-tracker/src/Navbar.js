import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <header>
      <h1>Dose Tracker</h1>
      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/doctors">Doctors</Link>
        <Link to="/patients">Patients</Link>
        <Link to="/location">Location</Link>
      </nav>
    </header>
  );
}

export default Navbar;


