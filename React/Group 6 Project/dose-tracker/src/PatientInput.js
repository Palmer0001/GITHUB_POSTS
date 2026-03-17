import React, { useState } from "react";

export default function PatientInput({ doseInfo = {}, children }) {
  const [patientName, setPatientName] = useState("");
  const [patientAge, setPatientAge] = useState("");
  const [patientSex, setPatientSex] = useState("");
  const [patientCondition, setPatientCondition] = useState("");
  const [lastDoseTaken, setLastDoseTaken] = useState("");
  const [patientAccessCode, setPatientAccessCode] = useState(""); 
  const [doseLeft, setDoseLeft] = useState(10);
  const [accessGranted, setAccessGranted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    try {
      if (patientAccessCode === doseInfo.accessCode) {
        setAccessGranted(true);
        alert(`Patient ${patientName} is allowed to take ${doseInfo.drugName}. Dose: ${doseInfo.dose}`);
        setDoseLeft(prevDoseLeft => prevDoseLeft - 1);
      } else {
        setAccessGranted(false);
        alert("Access code does not match. Access to drugs is denied.");
      }
    } catch (error) {
      console.error("Error in handleSubmit:", error);
      alert("An error occurred while processing the submission.");
    }
  };

  const ages = Array.from({ length: 100 }, (_, i) => i + 1); 
  const conditions = ["Diabetes", "Hypertension", "Asthma", "Heart Disease"];
  const lastDoses = [
    "Within 1 hour",
    "1-3 hours ago",
    "3-6 hours ago",
    "More than 6 hours ago"
  ];

  return (
    <div style={styles.mainContainer}>
      <div style={styles.container}>
        <h3 style={styles.heading}>Patient Input 🧑‍⚕️</h3>
        <form onSubmit={handleSubmit} style={styles.form}>
          <label style={styles.label}>
            Patient's Name:
            <input
              type="text"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              required
              style={styles.input}
            />
          </label>
          <label style={styles.label}>
            Patient's Age:
            <select
              value={patientAge}
              onChange={(e) => setPatientAge(e.target.value)}
              required
              style={styles.input}
            >
              <option value="">Select Age</option>
              {ages.map((age) => (
                <option key={age} value={age}>{age}</option>
              ))}
            </select>
          </label>
          <label style={styles.label}>
            Patient's Sex:
            <select
              value={patientSex}
              onChange={(e) => setPatientSex(e.target.value)}
              required
              style={styles.input}
            >
              <option value="">Select Sex</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </label>
          <label style={styles.label}>
            Medical Condition:
            <select
              value={patientCondition}
              onChange={(e) => setPatientCondition(e.target.value)}
              required
              style={styles.input}
            >
              <option value="">Select Condition</option>
              {conditions.map((condition) => (
                <option key={condition} value={condition}>{condition}</option>
              ))}
            </select>
          </label>
          <label style={styles.label}>
            Last Dose Taken:
            <select
              value={lastDoseTaken}
              onChange={(e) => setLastDoseTaken(e.target.value)}
              style={styles.input}
            >
              <option value="">Select Time</option>
              {lastDoses.map((dose) => (
                <option key={dose} value={dose}>{dose}</option>
              ))}
            </select>
          </label>
          <label style={styles.label}>
            Access Code: {}
            <input
              type="text"
              value={patientAccessCode}
              onChange={(e) => setPatientAccessCode(e.target.value)}
              required
              style={styles.input}
            />
          </label>
          {accessGranted && (
            <div style={styles.infoBox}>
              <p>Drug: {doseInfo.drugName}</p>
              <p>Dose: {doseInfo.dose}</p>
            </div>
          )}
          <p>Doses Left: {doseLeft}</p>
          <button type="submit" style={styles.button}>Submit Dose Taken</button>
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
    border: "2px solid #2196F3",
    borderRadius: 10,
    margin: 15,
    padding: 20,
    backgroundColor: "#e3f2fd",
  },
  heading: {
    fontSize: "1.5rem",
    marginBottom: 20,
    color: "#1565c0",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  label: {
    marginBottom: 15,
    fontSize: "1rem",
    color: "#0d47a1",
  },
  input: {
    padding: 8,
    borderRadius: 4,
    border: "1px solid #ccc",
  },
  button: {
    marginTop: 10,
    padding: 10,
    backgroundColor: "#2196F3",
    color: "#fff",
    border: "none",
    borderRadius: 4,
    cursor: "pointer",
  },
  infoBox: {
    backgroundColor: "#bbdefb",
    padding: 10,
    borderRadius: 5,
    marginTop: 10,
  },
  footer: {
    padding: 10,
    textAlign: "center",
    backgroundColor: "#0d47a1",
    color: "#fff",
    borderTop: "2px solid #2196F3",
  },
};
