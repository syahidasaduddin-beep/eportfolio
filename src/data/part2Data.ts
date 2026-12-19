export interface TransferableSkill {
  number: string;
  title: string;
  description: string;
}

export interface IntegrationScreenshot {
  id: string;
  src: string;
  label: string;
  title: string;
  caption: string;
  stack: string;
}

export interface CompetencyGapRow {
  requirement: string;
  currentCapability: string;
  evidenceSummary: string;
  evidenceImageIds?: string[];
  gap: 'Moderate' | 'Major';
  improvementNeeded: string;
}

export interface DevelopmentGoal {
  id: string;
  goal: string;
  action: string;
  expectedEvidence: string;
  timeline: string;
  phaseKey: '1-3' | '3-6' | '6-9' | '6-12' | '9-12' | '12-18' | 'ongoing';
}

export interface TimelinePhase {
  phase: string;
  range: string;
  title: string;
  items: string[];
}

export interface ReflectionEntry {
  number: string;
  topic: string;
  text: string;
}

export interface TrainingOpportunity {
  training: string;
  skillsToDevelop: string;
}

export interface ProjectVideoEvidence {
  id: string;
  roman: string;
  title: string;
  category: string;
  platform: 'mobile' | 'web';
  videoSrc: string;
  techStack: string[];
  highlights: string[];
}

export const SECTION_E_TRANSFERABLE_SKILLS: TransferableSkill[] = [
  {
    number: '1',
    title: 'Programming and Software Development',
    description:
      'My experience with programming and developing applications has helped me understand how software operates, how technical problems can be identified and how different system components interact.',
  },
  {
    number: '2',
    title: 'Database Management',
    description:
      'My exposure to MySQL and Firebase has provided me with basic knowledge of database structures, data storage and database operations. These concepts are useful when managing organizational systems and maintaining data integrity.',
  },
  {
    number: '3',
    title: 'System Development and Integration',
    description:
      'Working with technologies such as Flutter, Android Studio and Firebase has exposed me to application configuration, backend services and the integration of different system components.',
  },
];

export const SECTION_E_INTEGRATION_SCREENSHOTS: IntegrationScreenshot[] = [
  {
    id: 'system-ide',
    src: './assets/aistudio/system_b0e96bb9.png',
    label: 'Screenshot 01',
    title: 'Flutter & Firebase Initialization (Android Studio)',
    caption:
      'Source structure for recipe_matcher showing lib/ modules, Firebase options initialization, cloud synchronization, and role-aware screen routing in main.dart.',
    stack: 'Flutter · Dart · Android Studio',
  },
  {
    id: 'database-firestore',
    src: './assets/aistudio/database2_9e00233b.png',
    label: 'Screenshot 02',
    title: 'Cloud Firestore Collections (CookMatcher)',
    caption:
      'NoSQL document schema in Firebase Console organizing favorites, ingredients, pantry, recipes, substitutions, and users for real-time backend storage.',
    stack: 'Firebase · Cloud Firestore',
  },
  {
    id: 'admin-phpmyadmin',
    src: './assets/aistudio/admin_425f6d89.png',
    label: 'Screenshot 03',
    title: 'Relational Database ERD (phpMyAdmin)',
    caption:
      'Designer view for studentregistration2 mapping primary and foreign keys across lecturer, course, student, and registration tables in XAMPP MySQL.',
    stack: 'MySQL · phpMyAdmin · XAMPP',
  },
];

export const SECTION_E_COMPETENCY_GAPS: CompetencyGapRow[] = [
  {
    requirement: 'System Development',
    currentCapability: 'Basic–Intermediate',
    evidenceSummary: 'Recipe Matcher source code, backend integration & routing',
    evidenceImageIds: ['system-ide'],
    gap: 'Moderate',
    improvementNeeded: 'Learn server deployment, configuration and maintenance.',
  },
  {
    requirement: 'Database Management',
    currentCapability: 'Basic–Intermediate',
    evidenceSummary: 'Cloud Firestore collections & document structure',
    evidenceImageIds: ['database-firestore'],
    gap: 'Moderate',
    improvementNeeded:
      'Improve database administration, backup and recovery skills.',
  },
  {
    requirement: 'Server Administration',
    currentCapability: 'Basic',
    evidenceSummary: 'Local XAMPP / phpMyAdmin server & relational schema management',
    evidenceImageIds: ['admin-phpmyadmin'],
    gap: 'Major',
    improvementNeeded: 'Learn Linux and Windows Server administration.',
  },
];

export const SECTION_F_PLAN_INTRO =
  'To prepare myself for a future career as a Systems Administrator, I need to strengthen my existing computing knowledge while developing new technical and security-related competencies. My development plan focuses on improving my networking knowledge, system administration abilities, cybersecurity awareness and practical experience.';

export const SECTION_F_GOALS: DevelopmentGoal[] = [
  {
    id: 'security-fundamentals',
    goal: 'Improve security fundamentals',
    action:
      'Complete an introductory cybersecurity course covering network security, threats and vulnerabilities.',
    expectedEvidence: 'Course completion certificate and learning notes.',
    timeline: '3 months',
    phaseKey: '1-3',
  },
  {
    id: 'networking-knowledge',
    goal: 'Strengthen networking knowledge',
    action:
      'Study IP addressing, DNS, DHCP, routing and network configuration. Practise using Cisco Packet Tracer.',
    expectedEvidence:
      'Completed networking exercises and practical configurations.',
    timeline: '3–6 months',
    phaseKey: '3-6',
  },
  {
    id: 'linux-admin',
    goal: 'Develop Linux administration skills',
    action:
      'Install Linux on a virtual machine and practise command-line operations, user management and file permissions.',
    expectedEvidence:
      'Screenshots and documentation of Linux administration exercises.',
    timeline: '3–6 months',
    phaseKey: '3-6',
  },
  {
    id: 'server-admin',
    goal: 'Improve server administration skills',
    action:
      'Learn Windows Server installation, configuration, Active Directory and server management.',
    expectedEvidence:
      'A working virtual server environment and documented configurations.',
    timeline: '6–9 months',
    phaseKey: '6-9',
  },
  {
    id: 'network-security',
    goal: 'Develop network security skills',
    action:
      'Practise firewall configuration, VPN setup, access control and network monitoring in a controlled lab environment.',
    expectedEvidence:
      'Completed security lab exercises and configuration records.',
    timeline: '6–9 months',
    phaseKey: '6-9',
  },
  {
    id: 'programming-automation',
    goal: 'Improve programming and automation',
    action:
      'Learn Python, Bash or PowerShell to automate repetitive administrative tasks.',
    expectedEvidence: 'Working automation scripts and GitHub repository.',
    timeline: '6–12 months',
    phaseKey: '6-12',
  },
  {
    id: 'certifications',
    goal: 'Obtain relevant certifications',
    action:
      'Prepare for and pursue CompTIA Network+ or CompTIA Security+ certification.',
    expectedEvidence: 'Certification or examination completion record.',
    timeline: '9–12 months',
    phaseKey: '9-12',
  },
  {
    id: 'technical-portfolio',
    goal: 'Build a technical portfolio',
    action:
      'Document networking exercises, server configurations, security projects and troubleshooting activities.',
    expectedEvidence:
      'GitHub portfolio containing project descriptions, screenshots and documentation.',
    timeline: '6–12 months',
    phaseKey: '6-12',
  },
  {
    id: 'practical-experience',
    goal: 'Gain practical experience',
    action:
      'Apply for an IT support, system administration or cybersecurity internship.',
    expectedEvidence:
      'Internship experience, supervisor feedback or practical work records.',
    timeline: '12–18 months',
    phaseKey: '12-18',
  },
  {
    id: 'professional-connections',
    goal: 'Develop professional connections',
    action:
      'Participate in technology workshops, cybersecurity webinars and professional communities.',
    expectedEvidence:
      'Participation certificates, event records and professional connections.',
    timeline: 'Ongoing',
    phaseKey: 'ongoing',
  },
];

export const SECTION_F_TIMELINE_PHASES: TimelinePhase[] = [
  {
    phase: '01',
    range: 'Months 1–3',
    title: 'Foundation',
    items: [
      'Complete introductory cybersecurity learning.',
      'Strengthen basic networking knowledge.',
      'Identify areas requiring further improvement.',
    ],
  },
  {
    phase: '02',
    range: 'Months 3–6',
    title: 'Technical Development',
    items: [
      'Practise networking using Cisco Packet Tracer.',
      'Install and explore Linux.',
      'Begin basic server administration.',
    ],
  },
  {
    phase: '03',
    range: 'Months 6–9',
    title: 'Practical Security Skills',
    items: [
      'Explore Windows Server and Active Directory.',
      'Practise firewall configuration and network security.',
      'Start documenting practical projects.',
    ],
  },
  {
    phase: '04',
    range: 'Months 9–12',
    title: 'Professional Preparation',
    items: [
      'Prepare for relevant professional certifications.',
      'Develop automation scripts.',
      'Complete and publish technical portfolio projects.',
    ],
  },
  {
    phase: '05',
    range: 'Months 12–18',
    title: 'Career Preparation',
    items: [
      'Apply for relevant internships.',
      'Participate in professional activities.',
      'Gain practical experience in IT infrastructure and system administration.',
    ],
  },
];

export const SECTION_G_REFLECTIONS: ReflectionEntry[] = [
  {
    number: '01',
    topic: 'Understanding Systems Administration',
    text: "Through this career exploration, I have gained a better understanding of Systems Administration and its importance in maintaining an organization's IT infrastructure. I learned that the role involves more than managing computers and servers, as it also requires maintaining system availability, managing user access, troubleshooting technical issues and protecting organizational resources from security threats.",
  },
  {
    number: '02',
    topic: 'Network Security Awareness',
    text: 'My understanding of network security has also improved. Previously, I mainly viewed network security as protecting computers and networks from cyberattacks. However, I now understand that it involves multiple responsibilities, including firewall management, access control, secure communication, network monitoring and vulnerability prevention. Network security is an essential part of Systems Administration because a system must not only function properly but also remain protected against unauthorized access and potential threats.',
  },
  {
    number: '03',
    topic: 'Strengths & Foundation',
    text: 'I believe my existing skills in Java, Android Studio, XAMPP and Firebase could provide a foundation for entering this career. My experience with programming and application development has helped me understand how software and backend services operate. Additionally, my personal skills, particularly critical thinking, adaptability, time management and work ethic, could help me handle technical challenges and adapt to new technologies.',
  },
  {
    number: '04',
    topic: 'Key Competency Gap',
    text: 'The most important competency gap I have identified is my limited practical knowledge of network and server administration. Although I have experience developing applications and working with databases, I still need to improve my understanding of networking concepts, server configuration, Linux administration and network security.',
  },
  {
    number: '05',
    topic: 'Committed First Step',
    text: 'As my first step, I am personally committed to learning networking fundamentals and practising basic network configurations using Cisco Packet Tracer. I believe gaining practical experience will help me build a stronger technical foundation before progressing into more advanced areas of Systems Administration and cybersecurity.',
  },
  {
    number: '06',
    topic: 'Overall Takeaway',
    text: 'Overall, this exploration has helped me understand the skills, responsibilities and continuous learning required for my preferred career. It has also encouraged me to take a more proactive approach towards developing my technical abilities and preparing for my future professional career.',
  },
];

export const SECTION_H_TRAINING: TrainingOpportunity[] = [
  {
    training: 'Cisco Packet Tracer',
    skillsToDevelop: 'Network configuration and simulation',
  },
  {
    training: 'Cisco Networking Academy',
    skillsToDevelop: 'Networking fundamentals',
  },
  {
    training: 'Linux learning courses',
    skillsToDevelop: 'Linux commands and administration',
  },
  {
    training: 'CompTIA learning resources',
    skillsToDevelop: 'Networking and cybersecurity',
  },
];

export const SECTION_H_CISCO_LINK = {
  title: 'Getting Started with Cisco Packet Tracer – Cisco Networking Academy',
  url: 'https://www.netacad.com/courses/getting-started-cisco-packet-tracer',
  description:
    'It introduces network simulation and allows learners to practise networking without physical networking equipment.',
};

export const SECTION_H_PROJECTS: ProjectVideoEvidence[] = [
  {
    id: 'kampusmart',
    roman: 'iii',
    title: 'KampusMart – Campus Marketplace Web System',
    category: 'Web Application · MVC',
    platform: 'web',
    videoSrc: './assets/aistudio/kampusmart1_e3d30341.mp4',
    techStack: ['CodeIgniter 4', 'MySQL', 'MVC', 'Role-Based Access'],
    highlights: [
      'Developed a web-based marketplace for verified students to buy and sell items such as laptops, books, calculators, furniture and motorbike accessories.',
      'Built using the CodeIgniter 4 framework (MVC) with a MySQL database, including role-based access for admin, seller and buyer.',
      'Implemented user management, listing management, offers and orders, fee transactions, and an admin reports dashboard using join-table models.',
    ],
  },
  {
    id: 'recipe-matcher',
    roman: 'i',
    title: 'Recipe Matcher – Mobile Application',
    category: 'Mobile Application · Cloud',
    platform: 'mobile',
    videoSrc: './assets/aistudio/recipematcher_c25f93ba.mp4',
    techStack: ['Flutter', 'Android Studio', 'Firebase', 'Cloud Firestore'],
    highlights: [
      'Developed a mobile application using Flutter and Android Studio.',
      'Integrated Firebase services for backend functionality and data management.',
      'Tested application functionality using an Android device.',
      'Technical evidence: Application demonstration video, screenshots and source code.',
    ],
  },
  {
    id: 'eduplan',
    roman: 'ii',
    title: 'EduPlan – Academic Assignment Planner',
    category: 'Mobile Application · Local Security',
    platform: 'mobile',
    videoSrc: './assets/aistudio/eduplan_91344e93.mp4',
    techStack: ['Flutter', 'Android Studio', 'SQLite', 'SHA-256 Auth'],
    highlights: [
      'Developed a mobile assignment planner using Flutter and Android Studio for the Mobile Application Development final assessment.',
      'Implemented secure login and registration with salted SHA-256 password hashing, strong-password validation and two user roles (Student and Admin).',
      'Integrated a local SQLite database with full CRUD operations for assignments, schedules, chats and groups.',
    ],
  },
];

export const SECTION_H_CV = {
  fullName: 'SYAHID MUHAMMAD ASADUDDIN FAKHRUL ANUAR',
  contactLine: '21030, KUALA NERUS, TERENGGANU, MALAYSIA',
  phone: '01169371849',
  email: 'syahidasaduddin@gmail.com',
  summary:
    'Reliable student with customer service experience in fast-paced retail and food service environments. Provides clear communication, resolves customer complaints, and supports sales goals. Maintains calm, professional interactions under pressure through consistent follow-through.',
  experience: [
    {
      period: '07/2024 to Current',
      role: 'Temporary Food Service & Retail Assistant',
      employer: 'Various Employers / Event Vendors',
      bullets: [
        'Managed customer complaints to support satisfaction and maintain store reputation.',
        'Resolved customer inquiries and complaints with professionalism, offering practical solutions to customer needs.',
        'Analysed customer feedback to identify areas for improvement in service.',
      ],
    },
  ],
  skills: ['Communication skills', 'Computer literacy', 'Sales strategies'],
  education: [
    {
      period: '2022 to 2024',
      title: 'Malaysian Higher School Certificate (STPM): Arts',
      institution: 'SMK Kompleks Mengabang Telipot - Terengganu, Malaysia',
      note: 'GPA: 3.67',
    },
    {
      period: '2024 to Current',
      title: 'Bachelor with Honours: Computer Science (Software Development)',
      institution: 'Universiti Sultan Zainal Abidin - Terengganu, Malaysia',
      note: 'Undergraduate Track',
    },
  ],
  careerGoals:
    'My goal is to become an entrepreneur and establish multiple businesses across different industries. I aim to gain valuable experience, strengthen my management skills and turn business opportunities into sustainable ventures.',
  pdfUrl: './assets/aistudio/eportfolio_5046c089.pdf',
};
