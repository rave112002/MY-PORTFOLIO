export const profile = {
  name: 'John Raven Bayatan',
  role: 'Full-Stack Web Developer',
  tagline:
    'I build production-ready web applications from scratch and breathe new life into legacy codebases — across telemedicine, disaster risk management, and distribution systems.',
  email: 'johnravenbayatan@gmail.com',
  phone: '+63 998 386 4658',
  location: 'Taytay, Rizal · Philippines',
  github: 'https://github.com/rave112002',
  linkedin: 'https://www.linkedin.com/in/johnravenbayatan',
}

export const summary =
  'Full-Stack Web Developer experienced in building production-ready applications from scratch and optimizing inherited legacy codebases across telemedicine, disaster risk management, and distribution management systems. Proficient in React, Node.js, and relational databases, with a proven track record of delivering end-to-end software solutions.'

export const stats = [
  { value: '3+', label: 'Domains shipped' },
  { value: 'RS256', label: 'JWT auth implemented' },
  { value: '18–19', label: 'React versions in production' },
  { value: '5+', label: 'Third-party APIs integrated' },
]

export const skills = [
  {
    group: 'Frontend',
    items: [
      'JavaScript (ES6+)',
      'React.js (18–19)',
      'HTML5 & CSS3',
      'Tailwind CSS',
      'Ant Design',
      'Zustand',
      'TanStack Query',
      'React Router',
      'Vite',
    ],
  },
  {
    group: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs', 'JWT (RS256)', 'Argon2', 'Rate limiting'],
  },
  {
    group: 'Database',
    items: ['MySQL', 'Relational design'],
  },
  {
    group: 'Mapping & Data Viz',
    items: ['MapTiler', 'MapLibre GL', 'GeoJSON', 'Highcharts'],
  },
  {
    group: 'Tools',
    items: ['Git', 'GitHub', 'Postman', 'Axios'],
  },
]

export const experience = [
  {
    company: 'Dynamic Global Soft Inc.',
    role: 'Junior Software Developer',
    period: 'February 2025 — Present',
    location: 'Taytay, Rizal',
    points: [
      'Built frontend and backend modules from the ground up for a disaster preparedness Early Warning System for Philippine LGUs — hyperlocal weather monitoring, IoT sensor integration, live CCTV streaming, and interactive GeoJSON mapping.',
      'Developed automated environmental alerting for rainfall, flood, air quality, and weather-related risk monitoring.',
      'Integrated third-party services including Xweather, Open-Meteo, and PAGASA for real-time and forecast weather data aggregation.',
      'Developed secure RESTful APIs with Node.js and Express 5 — JWT (RS256) authentication, Argon2 password hashing, CSRF protection, XSS sanitization, and multi-profile rate limiting.',
      'Led the frontend reskin of a telemedicine platform for a new client using React 18, Ant Design, Tailwind CSS, and Zustand — redesigning the UI system without disrupting existing functionality.',
      'Maintained and enhanced a large-scale CMS and admin platform for a distribution company, shipping UI improvements, bug fixes, and feature work across order management, inventory, and geospatial reporting.',
    ],
  },
  {
    company: 'Ibex',
    role: 'Customer Service Agent · Subject-Matter Expert',
    period: 'January — October 2023',
    location: 'Parañaque City',
    points: [
      'Promoted to Subject-Matter Expert for technical expertise and the ability to mentor and train team members.',
      'Led team huddles and performance improvement initiatives to enhance operational efficiency.',
      'Maintained technical documentation, meeting minutes, and process records to support knowledge sharing.',
      'Award: Certificate of Excellence (Top Agent — Site).',
    ],
  },
]

export const education = [
  {
    school: 'Taguig City University',
    program: 'Bachelor of Science in Computer Science',
    period: '2021 — 2025',
    location: 'Taguig City',
  },
  {
    school: 'AMA Computer College — Makati',
    program: 'TVL — Information and Communications Technology',
    period: '2018 — 2020',
    location: 'Makati City',
  },
]
