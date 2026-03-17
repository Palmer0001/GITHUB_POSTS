import React from 'react';

function Home() {
  return (
    <main style={styles.mainContainer}>
      <section style={styles.welcomeSection}>
        <h2>Welcome</h2>
        <p>
          Dose-Tracker is an innovative React application designed to transform patient medication management. Our platform aims to enhance drug safety, prevent substance abuse, and provide a comprehensive approach to tracking and controlling medication usage.
        </p>
      </section>

      <section style={styles.importanceSection}>
        <h3>Empowering Responsible Medication Use</h3>
        <p>
          At Dose-Tracker, we believe that informed and controlled medication use is crucial for patient health and safety. By utilizing advanced web technologies and user-friendly design, our application offers a seamless experience for managing drug consumption patterns. This proactive approach helps in early intervention, reducing risks associated with drug abuse, overdose, and addiction.
        </p>
      </section>

      <section style={styles.featuresSection}>
        <h3>Key Features and Functionality</h3>
        <ol>
          <li>
            <h4>Comprehensive Medication Tracking</h4>
            <p>
              Dose-Tracker provides a robust system for logging and monitoring patient medication intake. Users can input their prescribed medications, including dosage, frequency, and specific instructions. The application keeps a detailed history of medication use, enabling thorough analysis and trend identification.
            </p>
          </li>
          <li>
            <h4>Intelligent Dose Control</h4>
            <p>
              Our advanced algorithm ensures patients adhere to their prescribed dosages. The system sends timely reminders for medication intake and alerts users and healthcare providers if there are deviations from the prescribed regimen. This feature helps in preventing accidental overdoses and ensures optimal therapeutic outcomes.
            </p>
          </li>
          <li>
            <h4>Real-time Monitoring and Alerts</h4>
            <p>
              Dose-Tracker continuously analyzes user data to detect patterns that may indicate potential drug abuse or addiction. Using machine learning algorithms, the application identifies red flags such as escalating dosages, frequent refill requests, or the use of contraindicated medications. Immediate alerts are generated for healthcare providers to enable swift intervention.
            </p>
          </li>
        </ol>
      </section>

      <section style={styles.conclusionSection}>
        <h3>Conclusion</h3>
        <p>
          Dose-Tracker represents a significant advancement in addressing drug abuse, overdose, and addiction. By integrating precise medication tracking, intelligent dose control, and proactive risk assessment, our application provides a comprehensive solution to one of healthcare's most pressing challenges. Whether you are a healthcare provider, patient, or caregiver, Dose-Tracker offers essential tools and insights for promoting safe and responsible medication use.
        </p>
        <p>
          Join us in our mission to create a safer and more informed approach to medication management. With Dose-Tracker, we are not just tracking medications; we are paving the way for a healthier and more secure future for all.
        </p>
      </section>

      <footer style={styles.footer}>
        <p>&copy; 2024 Dose Tracker. All rights reserved.</p>
      </footer>
    </main>
  );
}

const styles = {
  mainContainer: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    fontFamily: 'Arial, sans-serif',
  },
  welcomeSection: {
    backgroundColor: '#e8f5e9',
    padding: 20,
    borderBottom: '2px solid #4CAF50',
  },
  importanceSection: {
    backgroundColor: '#e3f2fd',
    padding: 20,
    borderBottom: '2px solid #2196F3',
  },
  featuresSection: {
    backgroundColor: '#fff',
    padding: 20,
    borderBottom: '2px solid #FFC107',
  },
  conclusionSection: {
    backgroundColor: '#fce4ec',
    padding: 20,
    borderBottom: '2px solid #F48FB1',
  },
  footer: {
    padding: 10,
    textAlign: 'center',
    backgroundColor: '#0d47a1',
    color: '#fff',
    borderTop: '2px solid #2196F3',
  },
};

export default Home;


