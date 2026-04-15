export const myProjects = [
  {
    projectTitle: "Secure E-Commerce Platform",
    category: ["mern", "js", "react", "css", "redux"],
    imgPath: "/EcommerceProjectImage1.png",
    vercelLink: "https://souq-box-to9j.vercel.app/",
    gitHubUrl: "https://github.com/ArciRamona/Souq-Box.git",
    text: "Stack: React.js, Redux Toolkit, Node.js, Express, MongoDB, Stripe API, AWS",
    subTitle: [
      `Developed a full-stack e-commerce application with secure authentication using JWT, refresh tokens, and bcrypt password hashing.
       Implemented input validation and sanitization to mitigate SQL injection and XSS attacks.
       Configured HTTPS, secure payment workflows via Stripe API, and enforced backend security best practices.
       (In progress - Deployed assets with AWS S3 encryption, restricted access using security groups, and applied cloud security controls).`,
    ],
  },

  {
    projectTitle: "Gemini Clone 2.0 (Secure AI Web Application)",
    category: ["mern", "js", "react", "css", "node"],
    imgPath: "/gemini.png",
    gitHubUrl: "https://github.com/ArciRamona/Gemini-Clone.git",
    text: "Stack: React.js, Gemini API",
    subTitle: [
      "Built a responsive AI-powered web application replicating core Gemini functionality.Secured API usage through environment variables, server-side proxy routing, and access control. Implemented rate limiting and CORS policies to protect against abuse and unauthorized access.",
    ],
    moreOnProject: "../../../MoreAboutProject/GCProject/GCP.html",
    vercelLink: "https://gemini-clone-peach-alpha.vercel.app/",
  },

  {
    projectTitle: "Secure Travel Tracker Application",
    category: ["mern", "js", "react", "sql", "css"],
    imgPath: "/Map.png",
    gitHubUrl: "https://github.com/ArciRamona/PostgreSQL-Travel-Tracker.git",
    text: "Stack: Node.js, EJS, Express, PostgresSQL",
    subTitle:
      "Designed and deployed a travel tracking system with secure session management. Sanitized user inputs to prevent injection vulnerabilities. Implemented role-based access control (RBAC) to manage different user permission levels.",
  },

  {
    projectTitle: "Medical Supplier E-Commerce Platform",
    category: ["mern", "js", "react", "sql", "css"],
    imgPath: "/Eco-mmerceMDS1.png",
    gitHubUrl: "https://github.com/ArciRamona/Eco-mmerce-store.git",
    text: "Teck Stack: React.js, Redux Toolkit, MongoDB, Node.js, Express, AWS",
    subTitle: [
      "Focused on integrating AWS WAF and IAM-based backend security. Planned SSL/TLS encryption and secure API gateway integration(In Progress – Security Architecture & AWS Integration Phase).",
    ],
    vercelLink: "https://eco-mmerce-store.vercel.app/",
  },

  {
    projectTitle: "Personal Developer Portfolio (React)",
    category: ["js", "react", "css", "Python", "Scikit-learn", "AWS SageMaker"],
    imgPath: "../../../public/portfolioimage.png", // TODO
    gitHubUrl: "https://github.com/ArciRamona/Gladys-Doroin-Portfolio.git",
    text: "Tech Stack:    React.js • CSS • Framer Motion • Lottie Animations • Vite  Features: Responsive UI/UX designAnimated sections using Framer Motion Project showcase with GitHub integration Skills and certifications display Bookkeeping & cybersecurity integration",
    subTitle: [
      "A fully responsive personal portfolio built using React.js to showcase my projects, skills, and experience in Cybersecurity, Cloud Security, Data Science, and Bookkeeping. Designed with modern UI principles, smooth animations, and component-based architecture.",
    ],
    vercelLink: "https://gladys-doroin-portfolio.vercel.app/",
  },

  {
    projectTitle: "Security Analytics Dashboard",
    category: ["Python", "AWS CloudWatch", "Plotly/Dash"],
    imgPath: "", // TODO
    gitHubUrl: "",
    text: "Stack: Python, Scikit-learn, AWS SageMaker",
    subTitle: [
      "Trained a machine learning model to detect abnormal login patterns and traffic spikes. Integrated with AWS Lambda for real-time detection and alerting. Created a Flask-based dashboard to visualize threat analytics.",
    ],
    vercelLink: "",
  },

  // {
  //   projectTitle: "Adobe Photoshop Design Project",
  //   category: ["ps"],
  //   imgPath: "/PhotoManipulationOrange&Fish-31.png",
  //   subTitle:
  //     "Unleashing Visual Fantasies: A Photoshop Photo Manipulation Journey",
  //   vercelLink:
  //     "https://www.facebook.com/media/set/?set=a.122094037844630732&type=3",
  // },

  // {
  //   projectTitle: "Adobe Illustration Design Project",
  //   category: ["Ai"],
  //   imgPath: "/Poster-Design-1.png",
  //   subTitle:
  //     "Illustrated Impact: Eye-Catching Posters with Artistic Poster Creations in Illustration",
  //   vercelLink:
  //     "https://www.facebook.com/media/set/?set=a.122097747002630732&type=3",
  // },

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
