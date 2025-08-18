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
              Aspiring Cloud Security & AI-Powered Software Engineer <br />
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
              I’m a Computer Science student and MERN Stack Developer with
              expertise in Data Science, Cloud Deployment, and Web Application
              Security. My work blends modern web technologies with AI-driven
              features — and now integrates advanced security practices to
              protect and scale applications in the cloud. <br /> <br />
              From building secure, scalable e-commerce platforms to deploying
              AI-powered analytics dashboards, I aim to deliver solutions that
              are{" "}
              <span className="AboutHighlights">
                functional, intelligent, and cyber-resilient
              </span>
              . Whether it’s securing web applications, analyzing data for
              threat detection, or designing seamless user experiences, my focus
              is on creating with purpose and precision. <br /> <br />
              Currently advancing in{" "}
              <span className="AboutHighlights">
                {" "}
                AWS Cloud Security, Ethical Hacking, and AI Security{" "}
              </span>{" "}
              to bridge the gap between software development and cybersecurity
              engineering.
              {/* Hi! I’m a Computer Science student passionate about building
              smart, scalable E-Commerce solutions. I specialize in the{" "}
              <span className="AboutHighlights">MERN stack</span>,{" "}
              <span className="AboutHighlights">JavaScript</span>, and{" "}
              <span className="AboutHighlights">Data Science</span>, with a
              growing focus on
              <span className="AboutHighlights">AI-powered features</span> for
              web apps. <br /> <br />
              With a creative edge in{" "}
              <span className="AboutHighlights">brand design</span>, I blend
              functionality with aesthetics to deliver seamless digital
              experiences. Whether it’s crafting responsive interfaces,
              analyzing data, or shaping brand identities - I aim to create with
              purpose and precision. Currently honing my skills in{" "}
              <span className="AboutHighlights">Web development</span> and{" "}
              <span className="AboutHighlights">Machine Learning</span>,
              focusing on integrating{" "}
              <span className="AboutHighlights">AI-driven Features</span> into
              e-commerce solutions. Whether it’s designing a responsive website,
              analyzing data for actionable insights, or crafting a compelling
              brand identity, I’m committed to excellence and continuous growth. */}
              {/* Hello! I’m a passionate Computer Science
              student with a knack for problem-solving and a love for creating
              impactful digital solutions. My expertise spans{" "}
              <span className="AboutHighlights">JavaScript</span> ,{" "}
              <span className="AboutHighlights">MERN stack development</span>,
              and <span className="AboutHighlights">Data Science</span>, with a
              specialization in{" "}
              <span className="AboutHighlights">E-commerce platforms</span>. I
              thrive on blending technology and innovation to build
              user-friendly applications that deliver seamless online
              experiences. <br /> <br /> Beyond development, I bring a creative
              edge as a <span className="AboutHighlights">Brand Creator</span>,
              leveraging my background in graphic design to craft visually
              engaging and cohesive brand identities. My unique combination of
              technical and artistic skills allows me to approach projects
              holistically, ensuring both functionality and aesthetics are at
              the forefront. <br />
              <br />
              I’m currently honing my skills in{" "}
              <span className="AboutHighlights">Web development</span> and{" "}
              <span className="AboutHighlights">Machine Learning</span>,
              focusing on integrating{" "}
              <span className="AboutHighlights">AI-driven Features</span> into
              e-commerce solutions. Whether it’s designing a responsive website,
              analyzing data for actionable insights, or crafting a compelling
              brand identity, I’m committed to excellence and continuous growth. */}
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
