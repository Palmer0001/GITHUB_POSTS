import React, { useState } from "react";

export default function DoctorInput({ updateDose, children }) {
  const [inputDose, setInputDose] = useState("");
  const [drugName, setDrugName] = useState("");
  const [drugType, setDrugType] = useState("");
  const [doctorName, setDoctorName] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [hospital, setHospital] = useState("");
  const [drugTime, setDrugTime] = useState("");
  const [accessCode, setAccessCode] = useState(""); 

  const handleSubmit = (event) => {
    event.preventDefault();
    if (updateDose) {
      try {
        updateDose({
          dose: inputDose,
          drugName,
          drugType,
          doctorName,
          specialty,
          hospital,
          drugTime,
          accessCode, 
        });
        setInputDose("");
        setDrugName("");
        setDrugType("");
        setDoctorName("");
        setSpecialty("");
        setHospital("");
        setDrugTime("");
        setAccessCode(""); 
      } catch (error) {
        console.error("Error updating dose:", error);
      }
    } else {
      console.warn("No updateDose function provided");
    }
  };

  const handleAlert = () => {
    alert("This drug should be taken at the prescribed time.");
  };


  const drugNames = ["Aspirin", "Tylenol", "Ibuprofen"];
  const drugTypes = ["Pill", "Liquid", "Injection"];
  const specialties = ["Cardiology", "Dermatology", "Neurology"];
  const hospitals = ["City Hospital", "County Clinic", "General Medical Center"];

  return (
    <div style={styles.mainContainer}>
      <div style={styles.container}>
        <h3 style={styles.heading}>Doctor Input 💊</h3>
        <form onSubmit={handleSubmit} style={styles.form}>
          <label style={styles.label}>
            Doctor's Name:
            <input
              type="text"
              value={doctorName}
              onChange={(e) => setDoctorName(e.target.value)}
              required
              style={styles.input}
            />
          </label>
          <label style={styles.label}>
            Specialty:
            <select
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              required
              style={styles.input}
            >
              <option value="">Select Specialty</option>
              {specialties.map((spec) => (
                <option key={spec} value={spec}>{spec}</option>
              ))}
            </select>
          </label>
          <label style={styles.label}>
            Hospital:
            <select
              value={hospital}
              onChange={(e) => setHospital(e.target.value)}
              required
              style={styles.input}
            >
              <option value="">Select Hospital</option>
              {hospitals.map((hos) => (
                <option key={hos} value={hos}>{hos}</option>
              ))}
            </select>
          </label>
          <label style={styles.label}>
            Drug Name:
            <select
              value={drugName}
              onChange={(e) => setDrugName(e.target.value)}
              required
              style={styles.input}
            >
              <option value="">Select Drug Name</option>
              {drugNames.map((name) => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
          </label>
          <label style={styles.label}>
            Drug Type:
            <select
              value={drugType}
              onChange={(e) => setDrugType(e.target.value)}
              required
              style={styles.input}
            >
              <option value="">Select Drug Type</option>
              {drugTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </label>
          <label style={styles.label}>
            Dose:
            <input
              type="text"
              value={inputDose}
              onChange={(e) => setInputDose(e.target.value)}
              required
              style={styles.input}
            />
          </label>
          <label style={styles.label}>
            Time to be Taken:
            <input
              type="time"
              value={drugTime}
              onChange={(e) => setDrugTime(e.target.value)}
              required
              style={styles.input}
            />
          </label>
          <label style={styles.label}>
            Access Code: {}
            <input
              type="text"
              value={accessCode}
              onChange={(e) => setAccessCode(e.target.value)}
              required
              style={styles.input}
            />
          </label>
          <button type="button" onClick={handleAlert} style={styles.button}>
            Alert for Timing
          </button>
          <button type="submit" style={styles.button}>Set Dose</button>
        </form>
        {children}
      </div>
      <footer style={styles.footer}>
        <p>&copy; 2024 Dose Tracker. All rights reserved.</p>
      </footer>
    </div>
  );
}

const styles = {
  mainContainer: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  },
  container: {
    flex: 1,
    border: "2px solid #4CAF50",
    borderRadius: 10,
    margin: 15,
    padding: 20,
    backgroundColor: "#e8f5e9",
  },
  heading: {
    fontSize: "1.5rem",
    marginBottom: 20,
    color: "#388e3c",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  label: {
    marginBottom: 15,
    fontSize: "1rem",
    color: "#2e7d32",
  },
  input: {
    padding: 8,
    borderRadius: 4,
    border: "1px solid #ccc",
  },
  button: {
    marginTop: 10,
    padding: 10,
    backgroundColor: "#4CAF50",
    color: "#fff",
    border: "none",
    borderRadius: 4,
    cursor: "pointer",
  },
  footer: {
    padding: 10,
    textAlign: "center",
    backgroundColor: "#2e7d32",
    color: "#fff",
    borderTop: "2px solid #4CAF50",
  },
};
