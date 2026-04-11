/* ────────────────────────────────────────────────────────────
   Portfolio Data — Hazem Ragab Saad
   Single source of truth for all portfolio content
──────────────────────────────────────────────────────────── */

export const profile = {
  name: 'Hazem Ragab Saad',
  title: 'Network Engineer & Full Stack Developer',
  tagline: 'Building robust networks and scalable web applications.',
  location: 'Sohag, Egypt',
  phone: '+20 115 841 4114',
  email: 'hazemzidan833@gmail.com',
  github: 'hazemzidan7',
  githubUrl: 'https://github.com/hazemzidan7',
  linkedin: 'https://linkedin.com/in/hazem-zidan',
  available: true,
  bio: [
    'I\'m a Network Engineer and Full Stack Web Developer with over 3 years of hands-on experience designing network infrastructures, building modern web applications, and providing technical support in enterprise environments.',
    'Currently serving as IT Technical Support Specialist at Egyptian E-Learning University, I bridge the gap between network engineering and software development — a rare combination that lets me build end-to-end solutions from the physical layer to the user interface.',
    'Passionate about education, I\'ve trained over 750 students in web development and networking, believing deeply that knowledge shared is knowledge multiplied.',
  ],
}

/* ── Achievements ──────────────────────────────────────── */
export const achievements = [
  {
    id: 1,
    value: 750,
    suffix: '+',
    label: 'Students Trained',
    description: 'Across web development and networking courses',
    icon: 'students',
  },
  {
    id: 2,
    value: 50,
    suffix: '+',
    label: 'Projects Delivered',
    description: 'Real-world applications in 18 months',
    icon: 'projects',
  },
  {
    id: 3,
    value: 3,
    suffix: '+',
    label: 'Years Experience',
    description: 'In network engineering & web development',
    icon: 'years',
  },
  {
    id: 4,
    value: 1,
    suffix: 'st',
    label: 'Faculty Rank',
    description: 'Top of class at Egyptian E-Learning University',
    icon: 'rank',
  },
]

/* ── Skills ────────────────────────────────────────────── */
export const skillCategories = [
  {
    id: 'frontend',
    label: 'Frontend',
    icon: 'frontend',
    skills: [
      { name: 'HTML5', level: 95, icon: 'html' },
      { name: 'CSS3', level: 90, icon: 'css' },
      { name: 'JavaScript', level: 88, icon: 'js' },
      { name: 'Bootstrap', level: 85, icon: 'bootstrap' },
      { name: 'jQuery', level: 80, icon: 'jquery' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    icon: 'backend',
    skills: [
      { name: 'Node.js', level: 82, icon: 'nodejs' },
      { name: 'Express.js', level: 80, icon: 'express' },
      { name: 'REST APIs', level: 85, icon: 'api' },
      { name: 'SQL', level: 78, icon: 'sql' },
      { name: 'MongoDB', level: 72, icon: 'mongo' },
    ],
  },
  {
    id: 'networking',
    label: 'Networking',
    icon: 'network',
    skills: [
      { name: 'CCNA', level: 90, icon: 'cisco' },
      { name: 'Network Troubleshooting', level: 92, icon: 'network' },
      { name: 'System Administration', level: 85, icon: 'sysadmin' },
      { name: 'Linux', level: 80, icon: 'linux' },
      { name: 'Cybersecurity', level: 75, icon: 'security' },
    ],
  },
  {
    id: 'programming',
    label: 'Programming',
    icon: 'code',
    skills: [
      { name: 'JavaScript', level: 88, icon: 'js' },
      { name: 'Java', level: 75, icon: 'java' },
      { name: 'C++', level: 70, icon: 'cpp' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Methods',
    icon: 'tools',
    skills: [
      { name: 'Git & GitHub', level: 85, icon: 'git' },
      { name: 'Agile / Scrum', level: 80, icon: 'agile' },
      { name: 'WordPress', level: 75, icon: 'wordpress' },
      { name: 'Technical Writing', level: 82, icon: 'docs' },
    ],
  },
]

/* ── Projects ──────────────────────────────────────────── */
export const projects = [
  {
    id: 1,
    title: 'University E-Learning Portal',
    description:
      'Full-featured e-learning platform built for Egyptian E-Learning University. Handles student registration, course management, and progress tracking for thousands of concurrent users.',
    tags: ['Node.js', 'MongoDB', 'HTML', 'CSS', 'JavaScript'],
    category: ['fullstack', 'web'],
    gradient: 'from-cyan-500 to-blue-600',
    featured: true,
    github: 'https://github.com/hazemzidan7',
    live: null,
    highlights: ['User authentication & role management', 'Course content delivery system', 'Real-time progress tracking'],
  },
  {
    id: 2,
    title: 'Network Infrastructure Dashboard',
    description:
      'Real-time network monitoring dashboard that visualizes device status, bandwidth usage, and alerts across university LAN. Built with HTML5 Canvas and live data polling.',
    tags: ['JavaScript', 'HTML5 Canvas', 'CSS', 'Bootstrap', 'REST API'],
    category: ['networking', 'web'],
    gradient: 'from-violet-500 to-purple-600',
    featured: true,
    github: 'https://github.com/hazemzidan7',
    live: null,
    highlights: ['Real-time device status tracking', 'Bandwidth visualization', 'Automated alert system'],
  },
  {
    id: 3,
    title: 'IT Helpdesk Management System',
    description:
      'Enterprise-grade IT support ticketing system that streamlines issue reporting, tracking, and resolution. Used internally at Egyptian E-Learning University.',
    tags: ['Node.js', 'SQL', 'HTML', 'CSS', 'JavaScript'],
    category: ['fullstack'],
    gradient: 'from-emerald-500 to-teal-600',
    featured: false,
    github: 'https://github.com/hazemzidan7',
    live: null,
    highlights: ['Ticket lifecycle management', 'Priority queue & SLA tracking', 'Performance reports & analytics'],
  },
  {
    id: 4,
    title: 'Student Management System',
    description:
      'Comprehensive academic management platform for tracking student enrollment, grades, and attendance. Developed for faculty use with a clean administrative UI.',
    tags: ['Java', 'SQL', 'HTML', 'Bootstrap', 'CSS'],
    category: ['fullstack'],
    gradient: 'from-orange-500 to-red-500',
    featured: false,
    github: 'https://github.com/hazemzidan7',
    live: null,
    highlights: ['Multi-role access control', 'Grade & attendance tracking', 'Automated report generation'],
  },
  {
    id: 5,
    title: 'Responsive Corporate Website',
    description:
      'High-performance marketing website for a corporate client with pixel-perfect responsive design, smooth animations, and optimized loading performance.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'jQuery'],
    category: ['web'],
    gradient: 'from-pink-500 to-rose-600',
    featured: false,
    github: 'https://github.com/hazemzidan7',
    live: null,
    highlights: ['Lighthouse score 95+', 'Cross-browser compatible', 'Mobile-first responsive design'],
  },
  {
    id: 6,
    title: 'Network Topology Designer',
    description:
      'Interactive drag-and-drop network topology design tool. Enables network engineers to plan and document infrastructure with visual representation and export capabilities.',
    tags: ['JavaScript', 'HTML5 Canvas', 'CSS', 'Bootstrap'],
    category: ['networking', 'web'],
    gradient: 'from-yellow-500 to-amber-600',
    featured: false,
    github: 'https://github.com/hazemzidan7',
    live: null,
    highlights: ['Drag-and-drop interface', 'Export to PNG/PDF', 'Device library with Cisco icons'],
  },
]

/* ── Experience ────────────────────────────────────────── */
export const experience = [
  {
    id: 1,
    role: 'IT Technical Support Specialist',
    company: 'Egyptian E-Learning University',
    companyShort: 'EELU',
    type: 'Full-time',
    period: '2023 – Present',
    location: 'Sohag, Egypt',
    current: true,
    color: 'cyan',
    description: [
      'Diagnose and resolve technical, network, and software issues for faculty, staff, and 10,000+ students',
      'Manage and maintain university LAN infrastructure including switches, routers, and access points',
      'Install, configure, and maintain hardware and software across all university labs and offices',
      'Document technical solutions, system configurations, and improvement proposals',
      'Lead IT onboarding for new staff, reducing setup time by 40%',
    ],
  },
  {
    id: 2,
    role: 'Front-End Designer & Instructor',
    company: 'Altarik Company',
    companyShort: 'Altarik',
    type: 'Remote · Qatar',
    period: '2020 – 2023',
    location: 'Remote (Qatar)',
    current: false,
    color: 'violet',
    description: [
      'Taught web design and development to 500+ students across structured online programs',
      'Delivered 50+ production-ready web projects within an 18-month period',
      'Built fully responsive UIs using HTML, CSS, JavaScript, and Bootstrap',
      'Ensured cross-browser compatibility and performance optimization for all deliverables',
      'Developed curriculum materials, exercises, and assessments for web design courses',
    ],
  },
  {
    id: 3,
    role: 'Full Stack Web Developer & Instructor',
    company: 'HZ Dot Company',
    companyShort: 'HZ Dot',
    type: 'Full-time',
    period: '2021 – 2023',
    location: 'Egypt',
    current: false,
    color: 'emerald',
    description: [
      'Built full-stack web applications using Node.js, SQL, and modern frontend technologies',
      'Designed RESTful APIs and database schemas for client projects',
      'Collaborated with UI/UX designers and stakeholders in agile development cycles',
      'Trained 250+ students in full-stack web development best practices',
      'Mentored junior developers, conducted code reviews, and set technical standards',
    ],
  },
]

/* ── Education ─────────────────────────────────────────── */
export const education = [
  {
    id: 1,
    degree: 'Bachelor of Computers and Information',
    field: 'Computers and Information Technology',
    institution: 'Egyptian E-Learning University',
    location: 'South Valley Center, Sohag, Egypt',
    period: '2019 – 2023',
    achievement: 'Ranked 1st in Faculty',
    gpa: 'Distinction',
    courses: [
      'Network Engineering & Administration',
      'Software Engineering',
      'Database Systems',
      'Operating Systems',
      'Data Structures & Algorithms',
      'Web Development',
    ],
  },
]

/* ── Certifications ────────────────────────────────────── */
export const certifications = [
  {
    id: 1,
    name: 'Web Development Diploma',
    issuer: 'National Telecommunication Institute (NTI)',
    year: '2022',
    category: 'Web Dev',
    color: 'cyan',
  },
  {
    id: 2,
    name: 'Networking Diploma',
    issuer: 'National Telecommunication Institute (NTI)',
    year: '2022',
    category: 'Networking',
    color: 'blue',
  },
  {
    id: 3,
    name: 'Cybersecurity Diploma',
    issuer: 'National Telecommunication Institute (NTI)',
    year: '2022',
    category: 'Security',
    color: 'violet',
  },
  {
    id: 4,
    name: 'Full Stack Development Training',
    issuer: 'Information Technology Institute (ITI)',
    year: '2021',
    category: 'Web Dev',
    color: 'emerald',
  },
  {
    id: 5,
    name: 'Network & Operating Systems',
    issuer: 'Egyptian E-Learning University (EELU)',
    year: '2021',
    category: 'Networking',
    color: 'indigo',
  },
  {
    id: 6,
    name: 'Digital Banking & Technology',
    issuer: 'Banque Misr',
    year: '2020',
    category: 'Business',
    color: 'amber',
  },
  {
    id: 7,
    name: 'Digital Markets Forum',
    issuer: 'Digital Markets Egypt',
    year: '2021',
    category: 'Business',
    color: 'rose',
  },
]

/* ── Navigation Links ──────────────────────────────────── */
export const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]
