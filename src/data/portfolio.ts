export type ProjectCategory = 'All' | 'Web & Full Stack' | 'IoT & Hardware' | 'Mobile UI';

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  score: string;
  period: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface ProjectItem {
  title: string;
  year: string;
  category: Exclude<ProjectCategory, 'All'>;
  stack: string[];
  badge?: string;
  linkLabel?: string;
  linkUrl?: string;
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface AchievementItem {
  title: string;
  subtitle: string;
  year?: string;
  description: string;
}

export const portfolioData = {
  name: 'Meda Venkata Sai Sravan Kumar',
  shortName: 'Sravan Kumar',
  tagline: 'B.Tech AI & Machine Learning Undergraduate · Java Full Stack & IoT Developer',
  summary:
    'Artificial Intelligence and Machine Learning undergraduate at Vishnu Institute of Technology with a CGPA of 8.72/10 and practical experience across IoT-based monitoring, web application development, and real-time data solutions. Completed a 10-week Java Full Stack training programme with exposure to Java backend development, HTML/CSS, and RESTful APIs. Built academic projects using ESP32, Node.js, Firebase, MongoDB, and Flutter, and demonstrated teamwork and problem-solving through a first-place inter-branch hackathon win. Interested in applying programming, data analysis, and AI/ML foundations to develop reliable, user-focused software and intelligent systems.',
  location: 'Bhimavaram & Vijayawada, Andhra Pradesh',
  email: 'medasravankumar85@gmail.com',
  phone: '+91-7396038489',
  // Add your exact profile URLs below when ready:
  linkedinUrl: '',
  githubUrl: '',
  portraitPath: '/profile.jpg',

  quickStats: [
    { label: 'B.Tech CGPA', value: '8.72 / 10' },
    { label: 'Intermediate (MPC)', value: '92.7%' },
    { label: 'Failathon Hackathon', value: '1st Place' },
    { label: 'NPTEL Certifications', value: 'Java & R (75%)' },
  ],

  education: [
    {
      institution: 'Vishnu Institute of Technology',
      location: 'Bhimavaram, Andhra Pradesh',
      degree: 'B.Tech in Artificial Intelligence and Machine Learning',
      score: 'CGPA: 8.72 / 10',
      period: 'July 2024 – 2028',
    },
    {
      institution: 'Narayana Junior College',
      location: 'Vijayawada, Andhra Pradesh',
      degree: 'Intermediate (MPC)',
      score: '92.7%',
      period: 'Completed',
    },
  ] satisfies EducationItem[],

  experience: [
    {
      role: 'Java Full Stack Developer',
      organization: 'EduSkills Foundation — 10-Week Industry Training Program',
      location: 'Online',
      period: 'Jan 2026 – Mar 2026',
      highlights: [
        'Completed an intensive 10-week full stack development course covering Java backend, HTML/CSS frontend, and RESTful API design.',
      ],
    },
    {
      role: 'Student Coordinator – Researchers Day',
      organization: 'Department of Artificial Intelligence & Machine Learning, Vishnu Institute of Technology',
      location: 'Bhimavaram, AP',
      period: '2026',
      highlights: [
        'Coordinated and managed the smooth conduct of the departmental research event, scheduling, and participant flow.',
      ],
    },
    {
      role: 'Student Coordinator – Researchers Day',
      organization: 'Department of Artificial Intelligence & Machine Learning, Vishnu Institute of Technology',
      location: 'Bhimavaram, AP',
      period: '2025',
      highlights: [
        'Co-managed event organization, session coordination, and on-ground conduct for the departmental Researchers Day.',
      ],
    },
  ] satisfies ExperienceItem[],

  projects: [
    {
      title: 'Event & Hackathon Management System',
      year: '2026',
      category: 'Web & Full Stack',
      stack: ['Node.js', 'MongoDB', 'HTML/CSS', 'Bootstrap'],
      highlights: [
        'Co-led and contributed as part of a 5-member team to build a web portal streamlining college event registrations, role-based access (student and faculty), and schedule conflict checks.',
        'Managed the presentations and group coordination and communication.',
      ],
    },
    {
      title: 'Smart Crop Monitoring System',
      year: '2025',
      category: 'IoT & Hardware',
      stack: ['IoT', 'ESP-32', 'DS18B20', 'MAX9814', 'Web Dashboard'],
      badge: 'Certified Project',
      linkLabel: 'Certificate',
      linkUrl: '',
      highlights: [
        'As a team member, contributed to designing and implementing an IoT-based real-time crop monitoring system using ESP-32 microcontroller with DS18B20 temperature sensor and MAX9814 modules.',
        'Built an AI-powered smart agriculture platform combining soil monitoring, live dashboards and alerts with crop-disease detection, severity assessment and remedy recommendations.',
        'Added a Gemini-powered AgriBot for farming queries and interactive web visualizations using JavaScript, Node.js, Express.js, FastAPI and Firebase Realtime Database.',
      ],
    },
    {
      title: 'Real-Time Weather Bot',
      year: '2025',
      category: 'Web & Full Stack',
      stack: ['Node.js', 'Firebase', 'REST API', 'HTML/CSS'],
      highlights: [
        'Developed a weather information bot providing real-time temperature, humidity, and wind data for any city queried by the user, backed by Firebase Realtime Database.',
      ],
    },
    {
      title: 'DailyCart – to-buy-list App UI',
      year: '2026',
      category: 'Mobile UI',
      stack: ['Flutter', 'Dart'],
      highlights: [
        'Co-led and collaborated within a 5-member team to design and build a responsive mobile shopping interface in Flutter and Dart featuring various UI components.',
      ],
    },
  ] satisfies ProjectItem[],

  skills: [
    {
      category: 'Programming Languages',
      items: ['C', 'Python', 'Java', 'SQL', 'R'],
    },
    {
      category: 'Web Technologies',
      items: ['HTML', 'CSS', 'Bootstrap'],
    },
    {
      category: 'Machine Learning',
      items: [
        'Classification',
        'Regression',
        'Scikit-learn',
        'Pandas',
        'NumPy',
        'Seaborn',
        'Matplotlib',
      ],
    },
    {
      category: 'Tools & Platforms',
      items: ['VS Code', 'Eclipse', 'Android Studio', 'GitHub', 'ESP-32 (IoT)', 'Canva'],
    },
    {
      category: 'Soft Skills',
      items: ['Communication', 'Problem Solving', 'Teamwork'],
    },
  ] satisfies SkillGroup[],

  achievements: [
    {
      title: '1st Place – Failathon Hackathon',
      subtitle: 'College-Wide Inter-Branch Competition',
      year: 'Apr 2025',
      description:
        'Won first prize in a college-wide inter-branch hackathon, competing across all departments with an innovative problem-solving project.',
    },
    {
      title: 'Programming in Java',
      subtitle: 'NPTEL Certification',
      description:
        'Successfully completed NPTEL-certified Java programming course, validating core language proficiency and object-oriented design skills.',
    },
    {
      title: 'Advanced R Programming for Data Analytics in Business',
      subtitle: 'NPTEL Certification · 75% Score',
      description:
        'Successfully completed NPTEL-certified R programming course (75% Score), demonstrating proficiency in statistical modeling and business data analytics.',
    },
  ] satisfies AchievementItem[],
};
