export const profile = {
  name: 'Kistagiri Rajkumar',
  role: 'Java Full Stack Developer',
  location: 'Anantapur, Andhra Pradesh, India',
  summary: 'Proficient Java Full Stack Developer with hands-on expertise in Java, Spring Boot, Hibernate, and REST APIs. Experienced in developing end-to-end web applications, responsive interfaces, and MySQL-backed services.',
  phone: '+91-7989901231',
  email: 'kistagirirajkumar@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rajkumar-kistagiri-8ba48426b',
  github: 'https://github.com/kistagirirajkumar-oss',
  resume: `${import.meta.env.BASE_URL}resume.pdf`,
};

export const skillGroups = [
  { name: 'Java & Programming', icon: 'java', skills: ['Core Java', 'OOP Concepts', 'Exception Handling', 'Multithreading', 'Collections Framework', 'Java 8 Lambda Expressions', 'Java 17'] },
  { name: 'Backend & APIs', icon: 'backend', skills: ['Spring Boot', 'Spring Security 6', 'Spring Data JPA', 'Hibernate', 'REST APIs', 'JWT', 'Input Validation'] },
  { name: 'Frontend', icon: 'frontend', skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Bootstrap'] },
  { name: 'Database & Tools', icon: 'database', skills: ['MySQL', 'CRUD / SQL', 'Git', 'GitHub', 'Maven', 'Postman', 'Apache Tomcat'] },
];

export const projects = [
  {
    type: 'FULL STACK · BANKING',
    name: 'GCB-WMP',
    description: 'Global Core Banking & Wealth Management Platform with customer registration, account management, balance enquiries, fund transfers, and transaction history.',
    stack: ['Java 17', 'Spring Boot', 'Spring Security', 'JWT', 'MySQL', 'React'],
    link: 'https://kistagirirajkumar-oss.github.io/Global-Core-Banking/',
    github: 'https://github.com/kistagirirajkumar-oss/Global-Core-Banking',
    visual: 'banking',
  },
  {
    type: 'CYBERSECURITY · MACHINE LEARNING',
    name: 'AI-Powered Cybersecurity Policy',
    description: 'A cybersecurity policy and framework project using the Random Forest algorithm.',
    stack: ['Random Forest', 'Cybersecurity'],
    link: '', github: '', visual: 'security',
  },
  {
    type: 'WEB DEVELOPMENT',
    name: 'Personal Portfolio',
    description: 'A responsive portfolio built with reusable components to showcase projects and technical skills, deployed via GitHub Pages.',
    stack: ['React.js', 'JavaScript', 'HTML5', 'CSS3'],
    link: '',
    github: 'https://github.com/kistagirirajkumar-oss',
    visual: 'portfolio',
  },
];
