// Mock data for Yaswant Sai Kavuri's Portfolio

export const personalInfo = {
  name: "Yaswant Sai Kavuri",
  title: "AI Automation Engineer",
  subtitle: "Masters in Computer Science | Healthcare AI Enthusiast",
  tagline: "Building intelligent solutions at the intersection of AI and Healthcare",
  email: "kavuriyaswant@gmail.com",
  phone: "951-545-7775",
  location: "Cincinnati, OH",
  linkedin: "https://www.linkedin.com/in/yaswant-sai-kavuri/",
  github: "https://github.com/yaswantsai",
  about: `I'm a passionate Computer Science graduate student at the University of Cincinnati, currently working as an AI Automation Engineer Intern at DHR Health. My focus lies in developing AI-driven solutions that transform healthcare delivery and operational efficiency.

With a strong foundation in deep learning, machine learning, and full-stack development, I've published research in prestigious journals and conferences on medical AI applications. I thrive on solving complex problems and building systems that make a real-world impact.`
};

export const education = [
  {
    id: 1,
    degree: "Master of Engineering in Computer Science",
    institution: "University of Cincinnati",
    location: "Cincinnati, OH",
    period: "2024 - 2026 (Expected)",
    current: true
  },
  {
    id: 2,
    degree: "Bachelor of Technology in Computer Science",
    institution: "Prasad V Potluri Siddhartha Institute of Technology",
    location: "JNTU Kakinada, India",
    period: "Aug 2020 - Jul 2024",
    current: false
  }
];

export const experience = [
  {
    id: 1,
    title: "AI Automation Engineer Intern",
    company: "DHR Health",
    period: "Sep 2025 - Mar 2026",
    type: "Onsite",
    current: true,
    highlights: [
      "Working on Infor Supply Chain Management system to optimize healthcare supply chain operations and inventory management",
      "Part of the AI team developing and implementing AI-driven automation solutions to streamline clinical and administrative workflows",
      "Building intelligent automation tools to enhance operational efficiency and reduce manual processes in healthcare delivery"
    ]
  },
  {
    id: 2,
    title: "Software Developer Intern",
    company: "Dev2prod Soft Solutions",
    period: "Jan 2024 - Jul 2024",
    type: "Hybrid",
    current: false,
    highlights: [
      "Developed and deployed responsive healthcare mobile applications using React.js, Next.js, and Expo Go, serving 500+ users",
      "Implemented RESTful APIs and integrated backend services using Node.js and Express.js, improving data retrieval efficiency by 30%",
      "Collaborated with cross-functional teams in an Agile environment to deliver 5+ features on schedule",
      "Optimized frontend performance, reducing page load times by 25% through code splitting and lazy loading techniques"
    ]
  },
  {
    id: 3,
    title: "Salesforce Developer Virtual Intern",
    company: "Salesforce & SmartInternz",
    period: "Aug 2023 - Oct 2023",
    type: "Remote",
    current: false,
    highlights: [
      "Completed 10-week intensive training program on Salesforce platform development and administration",
      "Developed custom Salesforce solutions using Apex, Visualforce, and Lightning Web Components",
      "Implemented workflow automation and data validation rules to streamline business processes"
    ]
  }
];

export const projects = [
  {
    id: 1,
    title: "Deep Learning Model for SLE Prediction",
    subtitle: "Systemic Lupus Erythematosus Prediction",
    description: "Developed a hybrid deep learning model combining Genetic Algorithm with Artificial Neural Networks to predict Systemic Lupus Erythematosus with 92% accuracy.",
    technologies: ["Python", "TensorFlow", "Keras", "Genetic Algorithm"],
    highlights: [
      "Achieved 92% prediction accuracy",
      "Processed 10,000+ samples from GEO dataset",
      "Reduced dimensionality by 40%",
      "Published in IJISAE (Scopus Indexed)"
    ],
    published: true,
    journal: "International Journal of Intelligent Systems and Applications in Engineering",
    category: "Research"
  },
  {
    id: 2,
    title: "Kidney Tumor Detection",
    subtitle: "Using ResNet and ResNeXt Architectures",
    description: "Built and trained deep convolutional neural network models to classify kidney tumors by type and stage with 89% accuracy using CT scan images.",
    technologies: ["Python", "PyTorch", "CNN", "OpenCV", "Transfer Learning"],
    highlights: [
      "Achieved 89% classification accuracy",
      "Processed 12,000+ CT scan images",
      "Implemented transfer learning techniques",
      "Published in IEEE Conference"
    ],
    published: true,
    journal: "IEEE - 2nd International Conference on Automation, Computing, and Renewable Systems",
    category: "Research"
  }
];

export const skills = {
  languages: ["Python", "Java", "C++", "C", "JavaScript", "SQL"],
  webTech: ["React.js", "Next.js", "Node.js", "Express.js", "MongoDB"],
  mlTools: ["TensorFlow", "Keras", "PyTorch", "Scikit-learn", "Pandas", "NumPy"],
  cloud: ["AWS (EC2, S3, Lambda)", "Docker", "Git", "Azure"],
  databases: ["MySQL", "MongoDB", "PostgreSQL"],
  tools: ["Jupyter Notebook", "Tableau", "Power BI", "Excel"]
};

export const certifications = [
  {
    id: 1,
    name: "Fabric Data Engineer Associate",
    issuer: "Microsoft",
    validity: "2025 - 2026",
    icon: "microsoft"
  },
  {
    id: 2,
    name: "AWS Certified Developer - Associate",
    issuer: "Amazon Web Services",
    validity: "2025 - 2028",
    icon: "aws"
  },
  {
    id: 3,
    name: "Generative AI Fundamentals",
    issuer: "Google Cloud Platform",
    validity: "2024",
    icon: "google"
  },
  {
    id: 4,
    name: "Programming Using Python",
    issuer: "Microsoft Technology Associate",
    validity: "Lifetime",
    icon: "microsoft"
  },
  {
    id: 5,
    name: "Database Administration Fundamentals",
    issuer: "Microsoft Technology Associate",
    validity: "Lifetime",
    icon: "microsoft"
  },
  {
    id: 6,
    name: "AI Foundations",
    issuer: "IBM",
    validity: "Lifetime",
    icon: "ibm"
  }
];

export const leadership = [
  {
    id: 1,
    role: "Secretary",
    organization: "ACM Student Chapter",
    description: "Organized technical workshops and coding competitions for 100+ students"
  },
  {
    id: 2,
    role: "Coordinator",
    organization: "UiPath RPA Competitions",
    description: "Led team in Robotic Process Automation challenges"
  },
  {
    id: 3,
    role: "Event Coordinator",
    organization: "Institute Innovation Council (IIC)",
    description: "Managed 24-hour national-level hackathon with 200+ participants"
  },
  {
    id: 4,
    role: "Volunteer",
    organization: "Youth Red Cross (YRC)",
    description: "Participated in medical camps serving underserved communities"
  }
];

export const navLinks = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" }
];
