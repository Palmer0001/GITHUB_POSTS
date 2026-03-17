import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home";
import DoctorInput from "./DoctorInput";
import PatientInput from "./PatientInput";
import Location from "./Location";
import DoseTracker from "./DoseTracker"; 
import "./styles.css";

function App() {
  return (
    <Router>
      <div>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/doctors" element={<DoctorInput />} />
          <Route path="/patients" element={<PatientInput />} />
          <Route path="/location" element={<Location />} />
          <Route path="/dose-tracker" element={<DoseTracker />} /> 
        </Routes>
      </div>
    </Router>
  );
}

export default App;
