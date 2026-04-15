/* eslint-disable no-unused-vars */
import React from "react";
import "./BookkeepingHero.css";
import { motion } from "framer-motion";

const BookkeepingHero = () => {
  return (
    <section id="Bookkeeping" className="hero-wrapper flex">
      <div className="left-section">
        <div className="bookkeeping-title">
          {/* Title */}
          <motion.h1
            initial={{ y: "2rem", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 2, type: "spring" }}
            className="title-bookkeeping"
          >
            Bookkeeping & Financial Systems <br />
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ x: "7rem", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 2.5, type: "spring" }}
            className="about"
          >
            I have completed training in{" "}
            <span className="AboutHighlights">bookkeeping</span> and{" "}
            <span className="AboutHighlights">financial data management</span>.
            I developed knowledge in transaction recording, ledgers, and
            financial workflows, focusing on accuracy and proper data
            organization.
            <br />
            <br />I am familiar with cloud-based accounting platforms such as{" "}
            <span className="AboutHighlights">QuickBooks Online</span>, and I
            understand key concepts such as reconciliation, reporting, and
            financial data handling.
            <br />
            <br />I am particularly interested in how{" "}
            <span className="AboutHighlights">
              cybersecurity principles apply to financial systems
            </span>
            — ensuring data integrity, protecting sensitive records, and
            supporting secure cloud-based accounting environments.
          </motion.p>

          {/* Skills / Highlights */}
          <motion.div
            initial={{ y: "2rem", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 2, type: "spring" }}
            className="all-icons flex"
          >
            <span className="skill">Bookkeeping</span>
            <span className="skill">Financial Data</span>
            <span className="skill">QuickBooks</span>
            <span className="skill">Reconciliation</span>
            <span className="skill">Reporting</span>
          </motion.div>
        </div>
      </div>

      {/* Right Section (Optional Illustration) */}
      <motion.div
        initial={{ y: "7rem", opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 3, type: "spring" }}
        className="right-section"
      >
        <img
          src="/undraw_finance_m6vw.png" // replace with your image or illustration
          alt="Bookkeeping"
          className="bookkeeping-animation"
        />
      </motion.div>
    </section>
  );
};

export default BookkeepingHero;
