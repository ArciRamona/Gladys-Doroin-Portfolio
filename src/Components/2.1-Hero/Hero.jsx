/* eslint-disable no-unused-vars */
import React from "react";
import "./Hero.css";
import Lottie from "lottie-react";
import Animation from "../../Animation/Animation - 1736463504875.json";
import { useRef } from "react";
import { motion } from "framer-motion";

const hero = () => {
  const lottieRef = useRef();
  return (
    <section id="About" className="hero-wrapper flex">
      <div className="left-section">
        <div className="heroBox">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 2,
              type: "spring",
            }}
            className="parent-avatar flex"
          >
            <img
              src="/182B4F41-9734-40CA-AB84-2AA49E03F9BA (1).jpg"
              className="avatar"
              width={250}
              alt=""
            ></img>
            <div className="icon-verified"></div>
          </motion.div>
          <div className="box1">
            <motion.h1
              initial={{ y: "2rem", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 3, type: "spring" }}
              className="title"
            >
              {" "}
              Aspiring Cloud Security Engineer <br />
              <span className="subTitle">
                AWS Cloud Security | Cybersecurity | Secure Software Engineering{" "}
              </span>
            </motion.h1>
            <motion.p
              id="About"
              initial={{ x: "7rem", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{
                duration: 3,
                type: "spring",
              }}
              className="about"
            >
              I am a Computer Science student building toward a career in{" "}
              <span className="AboutHighlights">Cloud Security Engineering</span>.
              My foundation includes secure full-stack development with the{" "}
              <span className="AboutHighlights">MERN stack</span>, Python,
              networking, Linux, and AWS fundamentals.

              <br /> <br />

              I am developing practical cloud security skills through focused
              projects in{" "}
              <span className="AboutHighlights">
                AWS identity and access management, security monitoring, and
                cloud configuration assessment
              </span>
              . My goal is to understand how cloud environments are designed,
              monitored, tested, and protected.

              <br /> <br />

              My software development experience includes authentication,
              password hashing, input validation, API integration, and database
              management. I am applying this foundation to build systems with
              security considered throughout the development lifecycle.

              <br /> <br />

              Alongside my technical studies, I have completed training in{" "}
              <span className="AboutHighlights">
                bookkeeping and financial data management
              </span>
              , including familiarity with QuickBooks Online. This gives me
              additional context for the importance of data integrity, access
              control, and protecting business information.

              <br /> <br />

              I am continuously strengthening my knowledge through hands-on
              practice and professional learning, with the long-term goal of
              contributing to secure, reliable, and resilient cloud
              infrastructure.
            </motion.p>
          </div>
          <motion.div
            initial={{ y: "2rem", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 2,
              type: "spring",
            }}
            className="all-icons flex"
            a
          >
            <div>
              <a
                className="icon icon-twitter"
                href="https://x.com/arcigaldondj?s=21&t=wvr81MN1HXwtIGMIuwzS1g"
                target="_blank"
              ></a>
            </div>
            <div>
              <a
                className="icon icon-facebook-square"
                href="https://www.facebook.com/profile.php?id=61568921961830"
                target="_blank"
              ></a>
            </div>
            <div>
              <a
                className="icon icon-linkedin-square"
                href="https://www.linkedin.com/in/gladys-ando-b73257251/"
                target="_blank"
              ></a>
            </div>
            <div>
              <a
                className="icon icon-instagram"
                href=" https://www.instagram.com/gba_do/"
                target="_blank"
              ></a>
            </div>
            <div>
              <a
                className="icon icon-github-square"
                href="    https://github.com/ArciRamona"
                target="_blank"
              ></a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* right section */}
      <motion.div
        initial={{ x: "7rem", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{
          duration: 5,
          type: "spring",
        }}
        className="right-section animation"
      >
        <Lottie
          lottieRef={lottieRef}
          className="hero-animation"
          onLoadedImages={() => {
            lottieRef.current?.setSpeed(0.5); // Fixing typo: `.currentsetSpeed` → `.current?.setSpeed`
          }}
          animationData={Animation}
        />
      </motion.div>
    </section>
  );
};

export default hero;
