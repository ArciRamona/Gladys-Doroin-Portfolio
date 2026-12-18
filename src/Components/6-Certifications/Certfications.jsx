/* eslint-disable no-unused-vars */
import React from "react";
import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { motion } from "framer-motion";
import "./Certifications.css"; // Import the CSS file for styling
import certificateImage from "../../assets/Certifications/UC-8aefaf7f-838a-4370-8f64-379197df8ca0.jpg";
import certificateDataAnalysis from "../../assets/Certifications/UC-f9841170-0c58-4fa8-8ee8-f2e171d2f2ed.jpg";
import certificationEcommerce from "../../assets/Certifications/UC-9c10d564-2f73-46a7-8755-ba9843b2e6d8.jpg";

const certifications = [
  {
    id: 1,
    title: "Full-Stack Web Developer ",
    issuer: "Udemy",
    year: 2023,
    img: certificateImage,
    link: "",
  },
  {
    id: 2,
    title: "Data Analysis | SQL, Tableau, Power BI & Excel",
    issuer: "Udemy",
    year: 2025,
    img: certificateDataAnalysis,
    link: "https://www.udemy.com/certificate/UC-f9841170-0c58-4fa8-8ee8-f2e171d2f2ed/",
  },
  {
    id: 3,
    title: "MERN Stack Full Ecommerce Site - Using React, Redux, Node.js",
    issuer: "Udemy",
    year: 2025,
    img: certificationEcommerce,
    link: "https://www.udemy.com/certificate/UC-9c10d564-2f73-46a7-8755-ba9843b2e6d8/",
  },
];

const Certifications = () => {
  const [theme, setTheme] = useState(
    localStorage.getItem("currentMode") ?? "dark",
  );

  useEffect(() => {
    if (theme === "light") {
      document.body.classList.remove("dark");
      document.body.classList.add("light");
    } else {
      document.body.classList.remove("light");
      document.body.classList.add("dark");
    }
  }, [theme]);
  return (
    <section id="certifications">
      <div>
        <motion.h2
          initial={{ y: "7rem", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            duration: 4,
            type: "spring",
          }}
          className="title-certifications"
        >
          Training & Professional Development
        </motion.h2>
      </div>
      <motion.div
        layout
        initial={{ transform: "scale(0)" }}
        animate={{ transform: "scale(1)" }}
        transition={{
          duration: 5,
          type: "spring",
        }}
        className="certifications-container"
      >
        {certifications.map((cert) => (
          <div className="cert-card" key={cert.id}>
            <img src={cert.img} alt={cert.title} />
            <h3>{cert.title}</h3>
            <p>
              Issued by {cert.issuer} - {cert.year}
            </p>
            <a href={cert.link} target="_blank" rel="noopener noreferrer">
              View Credential
            </a>
          </div>
        ))}
      </motion.div>

      <div className="learning-panel">
        <h3>Currently studying</h3>
        <div className="learning-items">
          <span><strong>In progress</strong> · Google Cybersecurity Professional Certificate</span>
          <span><strong>In progress</strong> · CompTIA Network+ (N10-009)</span>
          <span><strong>Next learning goal</strong> · CompTIA Security+ (SY0-701)</span>
          <span><strong>Future learning goal</strong> · AWS Solutions Architect – Associate</span>
        </div>
        <p className="learning-note">
          Learning goals are shown separately from completed credentials.
        </p>
      </div>
    </section>
  );
};
// ✅ Add PropTypes validation
Certifications.propTypes = {
  theme: PropTypes.string.isRequired, // Ensures theme is a required string prop
};

export default Certifications;
