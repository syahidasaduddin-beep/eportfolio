export interface EducationEntry {
  period: string;
  qualification: string;
  detail: string;
  highlight: string;
}

export interface CareerPathway {
  id: string;
  title: string;
  subtitle: string;
  cardTone: 'forest' | 'terracotta' | 'obsidian';
  responsibilities: string[];
  technicalSkills: string[];
  personalSkills: string[];
  qualifications: string[];
  industries: string[];
  progression: string[];
}

export interface RelevancePoint {
  title: string;
  description: string;
}

export interface SecurityResponsibility {
  number: string;
  title: string;
  description: string;
}

export interface FutureDevelopment {
  id: string;
  number: string;
  title: string;
  howItChangesCareer: string[];
  newSkillsNeeded: string[];
}

export const PART_1_ACADEMIC = {
  introParagraph:
    'I am a software development student with a strong foundation in the humanities and analytical research. Having earned a 3.67 CGPA in my Malaysian Higher School Certificate (STPM) in Literature (Art and History), I now channel my creative thinking, structured problem-solving, and technical curiosity into building reliable software, intuitive user experiences, and secure IT systems.',
  education: [
    {
      period: '2024–Current',
      qualification: 'Bachelor with Honours: Computer Science (Software Development)',
      detail: 'Universiti Sultan Zainal Abidin — Terengganu, Malaysia',
      highlight: 'Active Track',
    },
    {
      period: '2022–2024',
      qualification: 'Malaysian Higher School Certificate (STPM): Arts',
      detail: 'SMK Kompleks Mengabang Telipot — Terengganu, Malaysia (Literature: Art & History)',
      highlight: '3.67 CGPA',
    },
  ] as EducationEntry[],
  computingInterests: [
    {
      name: 'UI/UX Design',
      note: 'Human-centered interfaces informed by an art and visual composition background.',
    },
    {
      name: 'Artificial Intelligence (AI)',
      note: 'Intelligent automation, threat analysis, and modern software workflows.',
    },
    {
      name: 'Data Science',
      note: 'Turning structured data and system logs into actionable insight.',
    },
  ],
  technicalSkills: ['Java', 'Android Studio', 'XAMPP', 'Firebase', 'Canva'],
  personalSkills: [
    'Critical thinking',
    'Adaptability',
    'Time management',
    'Creativity',
    'Work ethic',
  ],
  workInterests: [
    {
      name: 'Creative Work',
      description: 'Designing thoughtful digital experiences and visual solutions.',
    },
    {
      name: 'Entrepreneurship',
      description: 'Building practical, value-driven products from concept to launch.',
    },
    {
      name: 'Research & Development',
      description: 'Exploring emerging technologies, security practices, and system improvements.',
    },
  ],
};

export const PART_1_CAREER_EXPLORATION: CareerPathway[] = [
  {
    id: 'cybersecurity-analyst',
    title: 'Cybersecurity Analyst',
    subtitle: 'Monitor, investigate & defend organizational networks',
    cardTone: 'forest',
    responsibilities: [
      'Monitor computer networks and systems for suspicious activities.',
      'Identify, investigate and respond to potential cyberattacks.',
      'Analyse security alerts, malware and system vulnerabilities.',
    ],
    technicalSkills: [
      'Network security and network protocols.',
      'Knowledge of operating systems such as Windows and Linux.',
      'Security Information and Event Management (SIEM) tools.',
    ],
    personalSkills: [
      'Analytical and critical thinking.',
      'Problem-solving and decision-making.',
      'Attention to detail.',
    ],
    qualifications: [
      "Bachelor's Degree in Cybersecurity, Computer Science or Information Technology.",
      'CompTIA Security+.',
      'CompTIA Cybersecurity Analyst (CySA+).',
    ],
    industries: [
      'Banking and financial institutions.',
      'Government agencies.',
      'Healthcare organizations.',
    ],
    progression: [
      'Junior SOC Analyst',
      'Cybersecurity Analyst',
      'Senior Security Analyst',
      'Security Operations Manager',
      'Chief Information Security Officer (CISO)',
    ],
  },
  {
    id: 'penetration-tester',
    title: 'Penetration Tester (Ethical Hacker)',
    subtitle: 'Simulate attacks to uncover & remediate weaknesses',
    cardTone: 'terracotta',
    responsibilities: [
      'Conduct authorized security tests on computer systems, networks and applications.',
      'Identify vulnerabilities that attackers could potentially exploit.',
      'Simulate cyberattacks to evaluate existing security measures.',
    ],
    technicalSkills: [
      'Knowledge of networking and operating systems.',
      'Ethical hacking and penetration testing techniques.',
      'Programming and scripting using Python, Bash or PowerShell.',
    ],
    personalSkills: [
      'Creative and critical thinking.',
      'Curiosity and willingness to learn.',
      'Strong problem-solving abilities.',
    ],
    qualifications: [
      "Bachelor's Degree in Cybersecurity, Computer Science or Information Technology.",
      'Certified Ethical Hacker (CEH).',
      'CompTIA PenTest+.',
    ],
    industries: [
      'Cybersecurity consulting firms.',
      'Banking and financial institutions.',
      'Government and defence organizations.',
    ],
    progression: [
      'Junior Penetration Tester',
      'Penetration Tester',
      'Senior Penetration Tester',
      'Red Team Specialist',
      'Security Consultant / Security Architect',
    ],
  },
  {
    id: 'security-engineer',
    title: 'Security Engineer',
    subtitle: 'Architect & maintain resilient defensive infrastructure',
    cardTone: 'obsidian',
    responsibilities: [
      'Design and implement security systems to protect organizational infrastructure.',
      'Configure firewalls, intrusion detection systems and access controls.',
      'Monitor and maintain security infrastructure.',
    ],
    technicalSkills: [
      'Network architecture and network security.',
      'Firewall configuration and management.',
      'Cloud security and infrastructure protection.',
    ],
    personalSkills: [
      'Technical problem-solving.',
      'Analytical and logical thinking.',
      'Attention to detail.',
    ],
    qualifications: [
      "Bachelor's Degree in Cybersecurity, Computer Science, Information Technology or Network Engineering.",
      'CompTIA Security+.',
      'Certified Information Systems Security Professional (CISSP).',
    ],
    industries: [
      'Cloud computing and technology companies.',
      'Banking and financial institutions.',
      'Government organizations.',
    ],
    progression: [
      'Junior Security Engineer',
      'Security Engineer',
      'Senior Security Engineer',
      'Security Architect',
      'Security Engineering Manager / Chief Information Security Officer (CISO)',
    ],
  },
];

export const PART_1_SELECTED_CAREER = {
  pathwayTitle: 'Systems Administration',
  roleDefinition:
    "A Systems Administrator is responsible for managing, maintaining and supporting an organization's computer systems, servers and IT infrastructure. This role ensures that systems operate efficiently, remain accessible and are protected against technical failures and security threats.",
  whySelected:
    'I find the responsibility of managing servers, maintaining infrastructure and ensuring system reliability interesting. I also see this career as an opportunity to develop practical technical skills while continuously learning about new technologies and security practices.',
  relationToInterests:
    'This career aligns with my interests in problem-solving, exploring technology and understanding how systems function. I enjoy working with different software, experimenting with technical solutions and identifying ways to improve existing systems.',
  relationToBackground:
    'My academic background in computing provides a foundation for pursuing Systems Administration. Through my studies, I have gained exposure to programming, database management, software development and computer systems. My experience working with development tools and technologies such as Android Studio, Flutter, Firebase, MySQL and GitHub has also helped me understand how applications, databases and backend services interact. These experiences provide useful foundational knowledge for understanding server management, system configurations and IT infrastructure.',
  supportingToolsFromBackground: [
    'Android Studio',
    'Flutter',
    'Firebase',
    'MySQL',
    'GitHub',
  ],
  networkSecurityRelevance: [
    {
      title: 'Firewall Management',
      description:
        'Configuring firewalls to control incoming and outgoing network traffic and prevent unauthorized access.',
    },
    {
      title: 'User Authentication & Access Control',
      description:
        'Managing user accounts, passwords and permissions to ensure that users can only access resources they are authorized to use.',
    },
    {
      title: 'Network Monitoring',
      description:
        'Monitoring network activities to identify suspicious connections, unusual traffic and potential security threats.',
    },
  ] as RelevancePoint[],
  securityResponsibilities: [
    {
      number: '01',
      title: 'System Updates & Patch Management',
      description:
        'Regularly updating operating systems, servers and software to fix security vulnerabilities.',
    },
    {
      number: '02',
      title: 'Data Backup & Recovery',
      description:
        'Performing regular backups and ensuring that important data can be restored following system failures or cyberattacks.',
    },
    {
      number: '03',
      title: 'Access Management',
      description:
        'Creating, managing and removing user accounts while applying appropriate access permissions.',
    },
  ] as SecurityResponsibility[],
};

export const PART_1_FUTURE_PROSPECTS: FutureDevelopment[] = [
  {
    id: 'ai-automation',
    number: '01',
    title: 'Artificial Intelligence (AI) & Cybersecurity Automation',
    howItChangesCareer: [
      'Systems Administrators may rely more on AI-powered tools to monitor server performance and detect security threats.',
      'Routine administrative tasks, such as system monitoring, log analysis and software updates, may become increasingly automated.',
      'Administrators may spend less time performing repetitive tasks and more time handling complex technical issues, security decisions and infrastructure management.',
    ],
    newSkillsNeeded: [
      'Understanding AI-powered cybersecurity tools and their limitations.',
      'Knowledge of automated threat detection and incident response.',
      'Ability to analyse security alerts and identify false positives.',
    ],
  },
  {
    id: 'cloud-security',
    number: '02',
    title: 'Cloud Computing & Cloud Security',
    howItChangesCareer: [
      'Systems Administrators may increasingly manage cloud-based infrastructure instead of relying entirely on physical servers.',
      'Administrators will need to manage virtual machines, cloud storage, cloud networks and remote computing resources.',
      'Organizations may adopt hybrid environments that combine traditional on-premises infrastructure with cloud services.',
    ],
    newSkillsNeeded: [
      'Knowledge of cloud platforms such as Amazon Web Services (AWS), Microsoft Azure and Google Cloud.',
      'Understanding cloud security configurations and access management.',
      'Knowledge of cloud data encryption and backup strategies.',
    ],
  },
];
