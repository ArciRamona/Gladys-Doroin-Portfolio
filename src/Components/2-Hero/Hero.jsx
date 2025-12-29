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
              src="/Enhance-ID_7141.jpg"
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
              Aspiring Cybersecurity, Cloud Security & Data Science <br />
              {/* <span className="subTitle">
                Enthusiast with a Passion for E-Commerce and Creative Design{" "}
              </span> */}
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
              {" "}
              I am a Computer Science student and{" "}
              <span className="AboutHighlights">
                Cybersecurity & Cloud Security Associate
              </span>{" "}
              with a strong foundation in secure web development, cloud
              deployment, and data-driven security analysis. My background
              includes hands-on experience with modern web technologies{" "}
              <span className="AboutHighlights">(MERN stack)</span>,
              <span className="AboutHighlights">
                Python-based data analysis
              </span>
              , and{" "}
              <span className="AboutHighlights">AWS cloud environments</span>,
              with a growing specialization in securing applications and
              infrastructure at scale. <br /> <br />
              My work focuses on building and protecting secure, scalable
              applications — from web platforms deployed in the cloud to
              data-driven dashboards used for monitoring and analysis. I apply
              cybersecurity principles such as access control, secure
              authentication, vulnerability awareness, and logging, alongside
              data analysis techniques to support threat detection and system
              reliability. <br /> <br />
              Currently, I am advancing my skills in{" "}
              <span className="AboutHighlights">AWS Cloud Security </span>,{" "}
              <span className="AboutHighlights">Ethical Hacking </span>, and{" "}
              <span className="AboutHighlights">
                AI-driven security concepts
              </span>
              , with the goal of bridging software development and cybersecurity
              engineering. I am passionate about creating solutions that are not
              only functional and intelligent, but also resilient, compliant,
              and secure by design.{" "}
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
