import { useState } from "react";
import "./Main.css";
import { myProjects } from "./projects";
import { motion } from "framer-motion";
// import { section } from "framer-motion/client";

function Main() {
  const [currentActive, setcurrentActive] = useState("all");
  const [arr, setArr] = useState(myProjects);

  const handleClick = (buttonCategory) => {
    setcurrentActive(buttonCategory);

    const newArr = myProjects.filter((item) => {
      const ZZZ = item.category.find((myItem) => {
        return myItem === buttonCategory;
      });

      return ZZZ === buttonCategory;
    });

    setArr(newArr);
  };

  return (
    <section id="projects-title">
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
          Cybersecurity & Cloud Security Projects
        </motion.h2>
      </div>
      <main id="Projects" className="flex">
        <section className="flex left-section">
          <button
            onClick={() => {
              setcurrentActive("all");

              setArr(myProjects);
            }}
            className={currentActive === "all" ? "active" : null}
          >
            All projects
          </button>

          <button
            onClick={() => {
              handleClick("css");
            }}
            className={currentActive === "css" ? "active" : null}
          >
            HTML & CSS
          </button>

          <button
            onClick={() => {
              handleClick("python");
            }}
            className={currentActive === "python" ? "active" : null}
          >
            Python
          </button>

          <button
            onClick={() => {
              handleClick("scikit-learn");
            }}
            className={currentActive === "scikit-learn" ? "active" : null}
          >
            Scikit-learn
          </button>

          <button
            onClick={() => {
              handleClick("aws-cloudWatch");
            }}
            className={currentActive === "aws-cloudWatch" ? "active" : null}
          >
            AWS CloudWatch
          </button>

          <button
            onClick={() => {
              handleClick("aws-SageMaker");
            }}
            className={currentActive === "aws-SageMaker" ? "active" : null}
          >
            AWS SageMaker
          </button>

          <button
            onClick={() => {
              handleClick("plotly/Dash");
            }}
            className={currentActive === "plotly/Dash" ? "active" : null}
          >
            Plotly/Dash
          </button>

          <button
            onClick={() => {
              handleClick("js");
            }}
            className={currentActive === "js" ? "active" : null}
          >
            JavaScript
          </button>

          <button
            onClick={() => {
              handleClick("react");
            }}
            className={currentActive === "react" ? "active" : null}
          >
            React
          </button>
          <button
            onClick={() => {
              handleClick("mern");
            }}
            className={currentActive === "mern" ? "active" : null}
          >
            MERN
          </button>
          <button
            onClick={() => {
              handleClick("redux");
            }}
            className={currentActive === "node" ? "active" : null}
          >
            Redux Toolkit
          </button>

          <button
            onClick={() => {
              handleClick("node");
            }}
            className={currentActive === "node" ? "active" : null}
          >
            Node & Express
          </button>

          <button
            onClick={() => {
              handleClick("sql");
            }}
            className={currentActive === "sql" ? "active" : null}
          >
            PostgreSQL
          </button>

          <button
            onClick={() => {
              handleClick("");
            }}
            className={currentActive === "" ? "active" : null}
          >
            SQL
          </button>

          {/* <button
            onClick={() => {
              handleClick("ps");
            }}
            className={currentActive === "ps" ? "active" : null}
          >
            Adobe Photoshop Design
          </button>

          <button
            onClick={() => {
              handleClick("Ai");
            }}
            className={currentActive === "Ai" ? "active" : null}
          >
            Adobe Illustration
          </button> */}
        </section>

        <section className="flex right-section ">
          {arr.map((item) => {
            return (
              <motion.article
                layout
                initial={{ transform: "scale(0)" }}
                animate={{ transform: "scale(1)" }}
                transition={{
                  duration: 2,
                  type: "spring",
                }}
                key={item.imgPath}
                className="card"
              >
                <img src={item.imgPath} alt="" width={269} />
                <div style={{ width: "256px" }} className="box">
                  <h1 className="title">{item.projectTitle}</h1>
                  <h3 className="text">{item.text}</h3>
                  <p className="sub-title">{item.subTitle}</p>
                  <div className="flex icons">
                    <div style={{ gap: "11px" }} className="flex">
                      <div>
                        <a className="icon-link1" href={item.vercelLink}></a>
                      </div>
                      <div>
                        <a
                          className="icon-github-square"
                          href={item.gitHubUrl}
                        ></a>
                      </div>
                    </div>

                    {/* <div>
                      <a
                        style={{ gap: "3px" }}
                        className="flex link"
                        href={item.moreOnProject}
                      >
                        more
                        <span
                          style={{ alignSelf: "end" }}
                          className="flex icon-arrow-right"
                        ></span>
                      </a>
                    </div> */}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </section>
      </main>
    </section>
  );
}

export default Main;
