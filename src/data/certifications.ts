import { Certification } from "@/components/CertificationCard";

export const certifications: Certification[] = [
  // Analytics Vidhya
  {
    id: "av-1",
    title: "Data Science Fundamentals",
    platform: "Analytics Vidhya",
    date: "Jan 2024",
    description: "Comprehensive course covering data analysis, statistical modeling, and machine learning fundamentals with Python.",
    pdfUrl: "#",
    logoUrl: "https://cdn.analyticsvidhya.com/wp-content/uploads/2020/03/cropped-Analytics-Vidhya-logo.png",
  },
  {
    id: "av-2",
    title: "Machine Learning Mastery",
    platform: "Analytics Vidhya",
    date: "Dec 2023",
    description: "Advanced machine learning techniques including ensemble methods, neural networks, and model optimization.",
    pdfUrl: "#",
    logoUrl: "https://cdn.analyticsvidhya.com/wp-content/uploads/2020/03/cropped-Analytics-Vidhya-logo.png",
  },
  {
    id: "av-3",
    title: "Deep Learning Specialization",
    platform: "Analytics Vidhya",
    date: "Nov 2023",
    description: "In-depth exploration of deep learning architectures, CNNs, RNNs, and practical implementations using TensorFlow and PyTorch.",
    pdfUrl: "#",
    logoUrl: "https://cdn.analyticsvidhya.com/wp-content/uploads/2020/03/cropped-Analytics-Vidhya-logo.png",
  },

  // Scaler Academy
  {
    id: "scaler-1",
    title: "Full Stack Web Development",
    platform: "Scaler Academy",
    date: "Feb 2024",
    description: "Comprehensive full-stack development program covering React, Node.js, databases, and system design principles.",
    pdfUrl: "#",
    logoUrl: "https://www.scaler.com/blog/content/images/2023/03/Scaler-Academy-Logo.png",
  },
  {
    id: "scaler-2",
    title: "Data Structures & Algorithms",
    platform: "Scaler Academy",
    date: "Jan 2024",
    description: "Advanced DSA course with focus on problem-solving, competitive programming, and interview preparation.",
    pdfUrl: "#",
    logoUrl: "https://www.scaler.com/blog/content/images/2023/03/Scaler-Academy-Logo.png",
  },
  {
    id: "scaler-3",
    title: "System Design Masterclass",
    platform: "Scaler Academy",
    date: "Dec 2023",
    description: "Learn to design scalable systems, understand distributed systems, microservices, and cloud architecture patterns.",
    pdfUrl: "#",
    logoUrl: "https://www.scaler.com/blog/content/images/2023/03/Scaler-Academy-Logo.png",
  },

  // Simplilearn
  {
    id: "simplilearn-1",
    title: "Cloud Computing Foundations",
    platform: "Simplilearn",
    date: "Mar 2024",
    description: "Introduction to cloud computing concepts, AWS services, and deploying applications on cloud infrastructure.",
    pdfUrl: "#",
    logoUrl: "https://www.simplilearn.com/ice9/assets/logo/logo.svg",
  },
  {
    id: "simplilearn-2",
    title: "DevOps Professional",
    platform: "Simplilearn",
    date: "Feb 2024",
    description: "Master DevOps tools and practices including Docker, Kubernetes, Jenkins, and CI/CD pipeline implementation.",
    pdfUrl: "#",
    logoUrl: "https://www.simplilearn.com/ice9/assets/logo/logo.svg",
  },
  {
    id: "simplilearn-3",
    title: "Cybersecurity Fundamentals",
    platform: "Simplilearn",
    date: "Jan 2024",
    description: "Essential cybersecurity concepts, threat analysis, security protocols, and best practices for secure development.",
    pdfUrl: "#",
    logoUrl: "https://www.simplilearn.com/ice9/assets/logo/logo.svg",
  },

  // Coursera
  {
    id: "coursera-1",
    title: "Google IT Automation with Python",
    platform: "Coursera",
    date: "Mar 2024",
    description: "Learn Python automation, Git, and IT automation best practices through Google's professional certificate program.",
    pdfUrl: "#",
    logoUrl: "https://d3njjcbhbojbot.cloudfront.net/api/utilities/v1/imageproxy/https://coursera_assets.s3.amazonaws.com/images/d6e62c736f0f9c7cd88e8e6e45c7c1ba.png",
  },
  {
    id: "coursera-2",
    title: "Meta Front-End Developer",
    platform: "Coursera",
    date: "Feb 2024",
    description: "Professional certificate covering modern front-end development with React, responsive design, and best practices.",
    pdfUrl: "#",
    logoUrl: "https://d3njjcbhbojbot.cloudfront.net/api/utilities/v1/imageproxy/https://coursera_assets.s3.amazonaws.com/images/d6e62c736f0f9c7cd88e8e6e45c7c1ba.png",
  },

  // Udacity
  {
    id: "udacity-1",
    title: "AI Programming with Python",
    platform: "Udacity",
    date: "Apr 2024",
    description: "Nanodegree program covering Python fundamentals, NumPy, Pandas, and building neural networks with PyTorch.",
    pdfUrl: "#",
    logoUrl: "https://www.udacity.com/images/svgs/udacity-tt-logo.svg",
  },
  {
    id: "udacity-2",
    title: "React Developer Nanodegree",
    platform: "Udacity",
    date: "Mar 2024",
    description: "Advanced React development covering hooks, context, Redux, React Router, and building production-ready applications.",
    pdfUrl: "#",
    logoUrl: "https://www.udacity.com/images/svgs/udacity-tt-logo.svg",
  },
];

// Group certifications by platform
export const groupedCertifications = certifications.reduce((acc, cert) => {
  if (!acc[cert.platform]) {
    acc[cert.platform] = [];
  }
  acc[cert.platform].push(cert);
  return acc;
}, {} as Record<string, Certification[]>);

// Get unique platforms/categories
export const categories = ["All", ...Object.keys(groupedCertifications).sort()];
