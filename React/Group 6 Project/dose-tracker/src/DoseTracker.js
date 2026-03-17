import React, { useState } from "react";
import DoctorInput from "./DoctorInput";
import PatientInput from "./PatientInput";

export default function DoseTracker() {
  const [doseInfo, setDoseInfo] = useState({
    dose: "",
    drugName: "",
    drugType: "",
    doctorName: "",
    specialty: "",
    hospital: "",
    drugTime: "",
  });

  const updateDose = (newDoseInfo) => {
    setDoseInfo(newDoseInfo);
  };

  return (
    <div className="dose-tracker">
      <h2>Dose Tracker</h2>
      <DoctorInput updateDose={updateDose}>
        <div>
          <h4>Additional Doctor Info</h4>
          <p>Ensure that all fields are filled correctly.</p>
        </div>
      </DoctorInput>
      <PatientInput doseInfo={doseInfo}>
        <div>
          <h4>Additional Patient Info</h4>
          <p>Make sure the patient's information is accurate.</p>
        </div>
      </PatientInput>
      <div>
        <h4>Drug Information</h4>
        <p>Drug Name: {doseInfo.drugName}</p>
        <p>Drug Type: {doseInfo.drugType}</p>
        <p>Doctor's Name: {doseInfo.doctorName}</p>
        <p>Specialty: {doseInfo.specialty}</p>
        <p>Hospital: {doseInfo.hospital}</p>
        <p>Time to be Taken: {doseInfo.drugTime}</p>
      </div>
    </div>
  );
}
