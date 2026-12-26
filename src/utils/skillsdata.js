import frontendIcon from '../assets/icons8-code-64.png';
import backendIcon from '../assets/icons8-backend-64.png';
import toolsIcon from '../assets/icons8-tools-64.png';
import softIcon from '../assets/icons8-learning-64.png';

export const SKILLS = [
    {
      title: "Frontend",
      icon: frontendIcon,
      skills: [
        { skill: "HTML", percentage: "85%" },
        { skill: "CSS", percentage: "75%" },
        { skill: "JavaScript", percentage: "60%" },
        { skill: "Flutter", percentage: "73%" }

      ],
    },
    {
      title: "Backend",
      icon: backendIcon,
      skills: [
        { skill: "Node.js", percentage: "60%" },
        { skill: "Express.js", percentage: "55%" },
        { skill: "MongoDB", percentage: "75%" },
        { skill: "MySQl", percentage: "85%" },
        { skill: "PostgreSQL", percentage: "75%" },
        { skill: "SpringBoot", percentage: "60%" },
        { skill: "PHP", percentage: "60%" }


      ],
    },
    {
      title: "Tools",
      icon: toolsIcon,
      skills: [
        { skill: "Git", percentage: "80%" },
        { skill: "VSCode", percentage: "85%" },
        { skill: "Webpack", percentage: "60%" }
      ],
    },
    {
      title: "Odoo ERP",
      icon: backendIcon,
      skills: [
        { skill: "Odoo 13 / 16 / 18 / 19 / 20" },
        { skill: "Module development & migration" },
        { skill: "Odoo ORM, QWeb, XML views" },
        { skill: "Odoo.sh & business workflows" },
        { skill: "Python" }
      ],
    },
    {
      title: "Web & CMS",
      icon: frontendIcon,
      skills: [
        { skill: "React.js" },
        { skill: "Django" },
        { skill: "Symfony" },
        { skill: "Bootstrap 5" },
        { skill: "CS-Cart & WordPress" },
        { skill: "REST APIs, JWT, Cloudinary" },
        { skill: "Dart, SQL, XML" }
      ],
    },
    {
      title: "DevOps & Network",
      icon: toolsIcon,
      skills: [
        { skill: "Docker & Terraform" },
        { skill: "GitHub & CI/CD" },
        { skill: "Linux" },
        { skill: "SQLite" },
        { skill: "CCNA Routing & Switching" },
        { skill: "Agile, training & support" }
      ],
    },
    {
      title: "Languages",
      icon: softIcon,
      skills: [
        { skill: "Arabic", percentage: "Native", bar: false },
        { skill: "French", percentage: "B2", bar: false },
        { skill: "English", percentage: "B1", bar: false },
        { skill: "Italian", percentage: "B1", bar: false }
      ],
    },
    {
      title: "Soft Skills",
      icon: softIcon,
      skills: [
        { skill: "Communication", percentage: "55%" },
        { skill: "Problem Solving", percentage: "75%" },
        { skill: "Time Management", percentage: "65%" }
      ],
    },
  ];