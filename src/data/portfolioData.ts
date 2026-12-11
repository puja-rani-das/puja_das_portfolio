export interface ProjectItem {
  id: 'crop' | 'traffic' | 'doctor';
  title: string;
  category: string;
  summary: string;
  detailedOverview: string;
  highlights: string[];
  tags: string[];
  modalTags: string[];
  imageUrl: string;
  imageAlt: string;
  githubUrl: string;
}

export interface PublicationItem {
  id: string;
  venue: string;
  title: string;
  typeLabel: string;
  year: string;
  authors: string;
  abstract: string;
  keywords: string[];
  bibtex: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  accent: 'primary' | 'secondary';
  icon: 'bar-chart-3' | 'code-2' | 'brain-circuit' | 'wrench';
  items: {
    name: string;
    icon:
      | 'shield-check'
      | 'check-square'
      | 'table-2'
      | 'pie-chart'
      | 'database'
      | 'terminal'
      | 'braces'
      | 'coffee'
      | 'server'
      | 'file-code'
      | 'sparkles'
      | 'trending-up'
      | 'table'
      | 'grid-3x3'
      | 'layers'
      | 'line-chart'
      | 'book-open'
      | 'code'
      | 'git-branch';
  }[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period?: string;
  metrics: { label: string; highlight?: boolean }[];
  dotTone: 'primary' | 'secondary' | 'outline';
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  accent: 'primary' | 'secondary';
}

export const PORTFOLIO_OWNER = {
  name: 'Puja Rani Das',
  initial: 'P',
  location: 'Dhaka, Bangladesh',
  locationTag: 'Dhaka, Bangladesh · UIU CSE Graduate',
  headlineRole:
    'Computer Science Graduate | Data Analytics Enthusiast | Machine Learning Researcher',
  heroBio:
    'I am a Computer Science and Engineering graduate passionate about transforming data into meaningful insights and developing intelligent solutions. I have experience in data validation, data quality management, project-based operations, machine learning, predictive analytics, and research.',
  portraitUrl: '/assets/aistudio/IMG-20261205-WA0188_e9c5647e.jpg',
  email: 'puja.rani.das.cse@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/puja-rani-das',
  linkedinHandle: 'puja-rani-das',
  githubUrl: 'https://github.com/pujaranidas',
  githubHandle: 'pujaranidas',
  tagline: 'Building insights through data, research, and technology.',
};

export const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#publications', label: 'Publications' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
] as const;

export const ABOUT_HIGHLIGHTS = [
  {
    id: 'role',
    label: 'Current Role',
    value: 'Executive – Ad Operations, SEBPO',
    icon: 'briefcase' as const,
    accent: 'primary' as const,
  },
  {
    id: 'thesis',
    label: 'Academic Thesis',
    value: 'Grade 4.00/4.00 at UIU',
    icon: 'graduation-cap' as const,
    accent: 'secondary' as const,
  },
  {
    id: 'publications',
    label: 'Publications',
    value: '3 Conference Papers',
    icon: 'book-open' as const,
    accent: 'primary' as const,
  },
  {
    id: 'focus',
    label: 'Core Focus',
    value: 'Data Analytics & ML',
    icon: 'cpu' as const,
    accent: 'secondary' as const,
  },
];

export const EXPERIENCE_LIST = [
  {
    id: 'sebpo',
    role: 'Executive – Ad Operations',
    company: 'SEBPO',
    period: 'October 2025 – Present',
    bullets: [
      'Support the US Data Analytics team in project-based operations and data management.',
      'Validate data and perform accuracy checks to maintain data consistency and quality.',
      'Communicate with clients to clarify requirements, share updates, and coordinate project activities.',
      'Collaborate with team members to meet project requirements, quality standards, and deadlines.',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    accent: 'primary',
    icon: 'bar-chart-3',
    items: [
      { name: 'Data Validation', icon: 'shield-check' },
      { name: 'Data Quality', icon: 'check-square' },
      { name: 'Excel', icon: 'table-2' },
      { name: 'Power BI', icon: 'pie-chart' },
      { name: 'SQL', icon: 'database' },
    ],
  },
  {
    id: 'programming-languages',
    title: 'Programming Languages',
    accent: 'secondary',
    icon: 'code-2',
    items: [
      { name: 'Python', icon: 'terminal' },
      { name: 'C/C++', icon: 'braces' },
      { name: 'Java', icon: 'coffee' },
      { name: 'PHP', icon: 'server' },
      { name: 'JavaScript', icon: 'file-code' },
    ],
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning & Libraries',
    accent: 'primary',
    icon: 'brain-circuit',
    items: [
      { name: 'Machine Learning', icon: 'sparkles' },
      { name: 'Predictive Modeling', icon: 'trending-up' },
      { name: 'Pandas', icon: 'table' },
      { name: 'NumPy', icon: 'grid-3x3' },
      { name: 'Scikit-learn', icon: 'layers' },
      { name: 'Matplotlib', icon: 'line-chart' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    accent: 'secondary',
    icon: 'wrench',
    items: [
      { name: 'MySQL', icon: 'database' },
      { name: 'Jupyter Notebook', icon: 'book-open' },
      { name: 'VS Code', icon: 'code' },
      { name: 'Git', icon: 'git-branch' },
    ],
  },
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'crop',
    title: 'Crop Price Forecasting',
    category: 'Predictive Modeling',
    summary:
      'Applied Linear Regression, Random Forest, and Support Vector Regression (SVR) to predict crop prices using machine learning techniques.',
    detailedOverview:
      'Applied Linear Regression, Random Forest, and Support Vector Regression (SVR) using Python, Pandas, and Scikit-learn to model and predict seasonal agricultural crop prices and support sustainable market planning.',
    highlights: [
      'Performed exploratory data analysis, missing value handling, and feature scaling on agricultural market records.',
      'Trained and compared Linear Regression, Random Forest Regressor, and Support Vector Regression (SVR) models.',
      'Evaluated predictive accuracy across multiple crop categories to identify non-linear price drivers.',
    ],
    tags: ['Python', 'Pandas', 'Scikit-learn'],
    modalTags: [
      'Python',
      'Pandas',
      'Scikit-learn',
      'Linear Regression',
      'Random Forest',
      'SVR',
    ],
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCThuQZB5P8cz-B5T5TIPAE-EYXpXAQSkC_X5jiHslUUNHOiNr462xocfPDLWIsZptc-hbt0wsyRVBXae2nytbVqnYXTEIvV0Dmhxh7UfY5rW8qZd3vlzgjiBz-tyEs9BgoaxVdtdXkAOYrTOJ7yz14fF5lr0znx9SeEXZU6qBlY-rfzi-sGJmPtyLJhhCUM1YPOHeWimvLEFhhBg8O63C0vLQ72jq5-2X7hTHpDz3OOZhAMKNFCMeY4FpOgg',
    imageAlt: 'Crop Price Forecasting machine learning illustration',
    githubUrl: 'https://github.com/pujaranidas',
  },
  {
    id: 'traffic',
    title: 'Traffic Volume Prediction',
    category: 'Supervised Machine Learning',
    summary:
      'Developed supervised machine learning models using traffic and weather data, evaluating model performance with RMSE, MAE, and R².',
    detailedOverview:
      'Developed supervised machine learning pipelines combining hourly traffic sensor counts with meteorological variables to forecast urban congestion patterns.',
    highlights: [
      'Engineered temporal and weather interaction features (temperature, precipitation, holiday indicators, peak hours).',
      'Benchmarked regression models with rigorous error metrics: Root Mean Squared Error (RMSE), Mean Absolute Error (MAE), and R².',
      'Visualized residual distributions and feature importances using Matplotlib for model interpretability.',
    ],
    tags: ['Python', 'Scikit-learn', 'RMSE / MAE / R²'],
    modalTags: ['Python', 'Scikit-learn', 'Supervised ML', 'RMSE', 'MAE', 'R²'],
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrB82s-SGRIkZTWKps1MbolITlauYNWpBkxC08XOrbRzDnC_8Ghsj70HoqdNE_b3lCYzb2ARFZ-e8H0dQ6MTIQbKnqZWT699unHtL0wufFXpyc-zSsirRBhEELYFHEwaq94CBVS3iJbg53Uc475AqOlG9-AhHAJE403baJ_C_cWNAmmj_jsptS5ga1eqQ7XjjFf8SmXri3XShXporLvDd25biEL0poeM-R3UM33L6QZSEN72r-o1-wfoHbo5vxCWV8A',
    imageAlt: 'Traffic Volume Prediction analytics illustration',
    githubUrl: 'https://github.com/pujaranidas',
  },
  {
    id: 'doctor',
    title: 'Doctor Appointment Booking Website',
    category: 'Full-Stack Web Application',
    summary:
      'Web-based doctor appointment booking application featuring user login, doctor profiles, doctor search, and appointment scheduling.',
    detailedOverview:
      'Designed and built a full-stack healthcare appointment scheduling platform enabling patients to browse specialist profiles, search availability, and manage bookings securely.',
    highlights: [
      'Implemented patient registration and session-based authentication in PHP and MySQL.',
      'Built dynamic doctor directory search filtering by specialization, availability, and consultation hours.',
      'Structured normalized relational MySQL tables for patient accounts, doctor schedules, and appointment records.',
    ],
    tags: ['HTML/CSS', 'JavaScript', 'PHP', 'MySQL'],
    modalTags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrD0XaGvC8e3wDaGBXECaoLY5YF1DxYJbWf6lzmwEfCJEz4Etse6ASkpgYW5vcg4wka4HBItSfIhxLIp1tosWeIRFicWCSh9dgxTu9KUM47uFfsU1DRp5pMNXj8RWWkDt8sttlryDNpm5sjppGc--tAK_8mRAqZdN0ddLMkRp9feTqEEJFUpO_ZqZlWpsYxnIw80uzoZwKVWJQfUf_llAiIwLktB8SmL4DeSeIDDBtdhyDw-nkwQGWtPzryXGST8Eic',
    imageAlt: 'Doctor Appointment Booking Website interface illustration',
    githubUrl: 'https://github.com/pujaranidas',
  },
];

export const PUBLICATIONS_LIST: PublicationItem[] = [
  {
    id: 'iccit-2023',
    venue: 'ICCIT 2023',
    title: 'Boosting Oversampling Methods for Imbalanced Data Classification',
    typeLabel: 'Conference Paper · 2023',
    year: '2023',
    authors: 'Puja Rani Das et al.',
    abstract:
      'Investigates synthetic oversampling strategies combined with gradient and ensemble boosting classifiers to mitigate class imbalance bias and improve minority-class recall and F1 performance across benchmark datasets.',
    keywords: ['Imbalanced Learning', 'Oversampling', 'Boosting', 'Classification'],
    bibtex: `@inproceedings{das2023boosting,
  title={Boosting Oversampling Methods for Imbalanced Data Classification},
  author={Das, Puja Rani and others},
  booktitle={2023 26th International Conference on Computer and Information Technology (ICCIT)},
  year={2023}
}`,
  },
  {
    id: 'ieee-tensymp-2024',
    venue: 'IEEE TENSYMP 2024',
    title:
      'Predicting Crop Prices using Machine Learning Algorithms for Sustainable Agriculture',
    typeLabel: 'IEEE Conference Paper · 2024',
    year: '2024',
    authors: 'Puja Rani Das et al.',
    abstract:
      'Evaluates supervised regression algorithms—including Random Forest, Support Vector Regression, and Linear Regression—on historical agricultural pricing datasets to enable reliable market forecasting for farmers and policymakers.',
    keywords: ['Agriculture Analytics', 'Crop Price Forecasting', 'Machine Learning', 'Regression'],
    bibtex: `@inproceedings{das2024predicting,
  title={Predicting Crop Prices using Machine Learning Algorithms for Sustainable Agriculture},
  author={Das, Puja Rani and others},
  booktitle={2024 IEEE Region 10 Symposium (TENSYMP)},
  year={2024}
}`,
  },
  {
    id: 'iccit-2024',
    venue: 'ICCIT 2024',
    title:
      'Multimodal Emotion Recognition Using Visual and Thermal Image Fusion: A Deep Learning Approach',
    typeLabel: 'Conference Paper · 2024',
    year: '2024',
    authors: 'Puja Rani Das et al.',
    abstract:
      'Proposes a deep learning multimodal fusion framework integrating visible-spectrum facial imagery with thermal infrared signatures to improve robustness of emotion recognition under varying illumination conditions.',
    keywords: ['Deep Learning', 'Multimodal Fusion', 'Thermal Imaging', 'Emotion Recognition'],
    bibtex: `@inproceedings{das2024multimodal,
  title={Multimodal Emotion Recognition Using Visual and Thermal Image Fusion: A Deep Learning Approach},
  author={Das, Puja Rani and others},
  booktitle={2024 27th International Conference on Computer and Information Technology (ICCIT)},
  year={2024}
}`,
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'bsc',
    degree: 'B.Sc. in Computer Science and Engineering',
    institution: 'United International University, Dhaka',
    period: '2020–2025',
    metrics: [
      { label: 'CGPA: 3.09/4.00' },
      { label: 'Thesis Grade: 4.00/4.00', highlight: true },
    ],
    dotTone: 'primary',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Certificate (HSC), Science',
    institution: 'Cambrian College, Dhaka',
    metrics: [{ label: 'GPA: 5.00/5.00' }],
    dotTone: 'secondary',
  },
  {
    id: 'ssc',
    degree: 'Secondary School Certificate (SSC), Science',
    institution: 'A. Malek Institution, Cumilla',
    metrics: [{ label: 'GPA: 4.50/5.00' }],
    dotTone: 'outline',
  },
];

export const CERTIFICATIONS_LIST: CertificationItem[] = [
  {
    id: 'ml-spec',
    title: 'Machine Learning Specialization',
    issuer: 'Coursera, DeepLearning.AI',
    accent: 'primary',
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics for Beginners',
    issuer: '10 Minute School, She STEM',
    accent: 'secondary',
  },
  {
    id: 'redhat',
    title: 'Red Hat System Administrator Course',
    issuer: 'United International University',
    accent: 'primary',
  },
];
