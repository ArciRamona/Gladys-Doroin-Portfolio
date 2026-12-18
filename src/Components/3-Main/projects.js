const souqBox = {
  id: "souqbox",
  projectTitle: "SouqBox",
  eyebrow: "Secure application engineering",
  status: "Existing project",
  category: ["application", "fullstack"],
  image: "/EcommerceProjectImage1.png",
  text: "MERN Stack · JWT · bcrypt · Stripe · AWS S3",
  description:
    "A full-stack e-commerce platform built with React, Node.js, Express, and MongoDB. The project brings together authentication, password hashing, input validation, payment integration, and cloud-storage security work.",
  highlights: [
    "JWT-based authentication and refresh-token workflow",
    "Password hashing with bcrypt",
    "Input validation and sanitization",
    "Stripe payment integration",
    "AWS S3 storage security work in progress"
  ],
  github: "https://github.com/ArciRamona/Souq-Box",
  live: "https://souq-box-to9j.vercel.app/"
};

export const myProjects = [
  {
    id: "cloudguard",
    projectTitle: "CloudGuard",
    eyebrow: "Cloud identity & access management",
    status: "In progress",
    category: ["cloud"],
    icon: "01",
    text: "AWS IAM · IAM Policies · Roles · MFA",
    description:
      "A hands-on AWS project focused on protecting cloud identities and resources through least-privilege access, carefully scoped policies, role-based access, and stronger authentication.",
    highlights: [
      "Design least-privilege IAM policies",
      "Configure roles and controlled access",
      "Review permissions and reduce over-privilege",
      "Apply MFA and document access controls"
    ],
    github: "",
    live: ""
  },
  {
    id: "cloudwatch",
    projectTitle: "Cloud Security Monitoring",
    eyebrow: "Logging, detection & alerting",
    status: "Planned",
    category: ["cloud"],
    icon: "02",
    text: "CloudTrail · GuardDuty · CloudWatch",
    description:
      "A cloud monitoring lab that will collect AWS activity, surface suspicious events, and demonstrate how security findings can be investigated and escalated.",
    highlights: [
      "Enable and review AWS CloudTrail events",
      "Explore GuardDuty findings",
      "Create CloudWatch metrics and alarms",
      "Document alert triage and response steps"
    ],
    github: "",
    live: ""
  },
  {
    id: "cloud-red-team",
    projectTitle: "Cloud Red Team Lab",
    eyebrow: "Cloud security assessment",
    status: "Planned",
    category: ["cloud"],
    icon: "03",
    text: "AWS IAM · VPC · Security Groups · AWS Config",
    description:
      "An isolated AWS lab for assessing cloud configuration and identifying security weaknesses safely, then documenting evidence, risk, and defensive remediation.",
    highlights: [
      "Review IAM permissions and trust relationships",
      "Assess network exposure and security groups",
      "Identify selected cloud misconfigurations",
      "Record findings and remediation guidance"
    ],
    github: "",
    live: ""
  },
  {
    ...souqBox,
    id: "souqbox",
    icon: "04"
  }
];
