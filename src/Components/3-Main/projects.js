export const myProjects = [
  {
    projectTitle: "E-Commerce Security Platform",
    category: ["mern", "js", "react", "css", "redux"],
    imgPath: "/EcommerceProjectImage1.png",
    vercelLink: "https://souq-box-to9j.vercel.app/",
    gitHubUrl: "https://github.com/ArciRamona/Souq-Box.git",
    text: "Stack: React.js, Redux Toolkit, Node.js, Express, MongoDB, Stripe API",
    subTitle: [
      `Developed a full-stack e-commerce solution with secure authentication (JWT + refresh tokens) and password hashing (bcrypt).
    Implemented input validation to prevent SQL injection and XSS attacks.
    Configured HTTPS and secure payment handling via Stripe API.
    Deployed with AWS S3 encryption and security group restrictions.`,
    ],
  },

  {
    projectTitle: "Gemini Clone 2.0",
    category: ["mern", "js", "react", "css", "node"],
    imgPath: "/gemini.png",
    gitHubUrl: "https://github.com/ArciRamona/Gemini-Clone.git",
    text: "Stack: React.js, Gemini API",
    subTitle: [
      "Built a responsive web application replicating the core functionality of Google Gemini. Secured API calls through environment variables and server-side proxy routing. Added rate limiting and CORS policies to enhance API security",
    ],
    moreOnProject: "../../../MoreAboutProject/GCProject/GCP.html",
    vercelLink: "https://gemini-clone-peach-alpha.vercel.app/",
  },

  {
    projectTitle: "Travel Tracker Application",
    category: ["mern", "js", "react", "sql", "css"],
    imgPath: "/Map.png",
    gitHubUrl: "https://github.com/ArciRamona/PostgreSQL-Travel-Tracker.git",
    text: "Stack: Node.js, EJS, RDBMS (PostgreSQL), Express",
    subTitle: [
      "Designed and deployed a travel tracking app with secure session management. Sanitized user inputs to prevent injection attacks. Enforced role-based access control for different user tiers.",
    ],
    moreOnProject: "../../../MoreAboutProject/TTPProject/TTP.html",
  },

  {
    projectTitle: "Medical Supplier E-Commerce Website (In Progress)",
    category: ["mern", "js", "react", "sql", "css"],
    imgPath: "/Eco-mmerceMDS1.png",
    gitHubUrl: "https://github.com/ArciRamona/Eco-mmerce-store.git",
    text: "Stack: React.js, Redux Toolkit, MongoDB, Node.js, Express",
    subTitle: [
      "Focused on integrating AWS WAF and IAM-based backend security. Planned SSL/TLS encryption and secure API gateway integration.",
    ],
    vercelLink: "https://eco-mmerce-store.vercel.app/",
  },

  {
    projectTitle: "AI-Powered Intrusion Detection (Portfolio Project)",
    category: ["js", "react", "css", "Python", "Scikit-learn", "AWS SageMaker"],
    imgPath: "/MyReactPortfolioResourceCode1.png", // TODO
    gitHubUrl: "https://github.com/ArciRamona/Gladys-Doroin-Portfolio.git",
    text: "Stack: Python, Scikit-learn, AWS SageMaker",
    subTitle: [
      "Trained a machine learning model to detect abnormal login patterns and traffic spikes. Integrated with AWS Lambda for real-time detection and alerting. Created a Flask-based dashboard to visualize threat analytics.",
    ],
    vercelLink: "https://gladys-doroin-portfolio.vercel.app/",
  },

  {
    projectTitle: "Security Analytics Dashboard (Portfolio Project)",
    category: ["Python", "AWS CloudWatch", "Plotly/Dash"],
    imgPath: "", // TODO
    gitHubUrl: "",
    text: "Stack: Python, Scikit-learn, AWS SageMaker",
    subTitle: [
      "Trained a machine learning model to detect abnormal login patterns and traffic spikes. Integrated with AWS Lambda for real-time detection and alerting. Created a Flask-based dashboard to visualize threat analytics.",
    ],
    vercelLink: "",
  },

  {
    projectTitle: "Adobe Photoshop Design Project",
    category: ["ps"],
    imgPath: "/PhotoManipulationOrange&Fish-31.png",
    subTitle:
      "Unleashing Visual Fantasies: A Photoshop Photo Manipulation Journey",
    vercelLink:
      "https://www.facebook.com/media/set/?set=a.122094037844630732&type=3",
  },

  {
    projectTitle: "Adobe Illustration Design Project",
    category: ["Ai"],
    imgPath: "/Poster-Design-1.png",
    subTitle:
      "Illustrated Impact: Eye-Catching Posters with Artistic Poster Creations in Illustration",
    vercelLink:
      "https://www.facebook.com/media/set/?set=a.122097747002630732&type=3",
  },

  // {
  //   projectTitle: "Adobe Illustration",
  //   category: ["Ai"],
  //   imgPath: "../../../public/ArciDesign2.png",
  // },
];

// const [theme, setTheme] = useState("dark");

// useEffect(() => {
//   if (theme === "light") {
//     document.body.classList.remove("dark");
//     document.body.classList.toogle("light");
//   }
// }, [theme]);

// onClick={() => {
//   setTheme("light");
// }}
