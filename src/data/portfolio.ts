export interface Project {
  id: string;
  name: string;
  category: 'AI / ML' | 'FULL STACK' | 'SAAS' | 'WEB' | 'ROBOTICS' | 'EXPERIMENTS';
  status: 'BUILT' | 'PROTOTYPE' | 'ACTIVE' | 'CONCEPT';
  statusLabel: string;
  shortDescription: string;
  problem: string;
  solution: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  caseStudy?: {
    problemDetailed: string;
    ideaDetailed: string;
    architectureDetailed: string;
    technologyDetailed: string[];
    whatIBuilt: string[];
    challenges: string[];
    learnings: string[];
    currentStatusDetailed: string;
  };
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: { name: string; icon?: string; badge?: string }[];
}

export interface TimelineEntry {
  period: string;
  title: string;
  organization?: string;
  description: string;
  highlights: string[];
  current?: boolean;
}

export interface PortfolioData {
  personal: {
    name: string;
    shortName: string;
    role: string;
    headline: string;
    highlightWords: string[];
    subheadline: string;
    statusBadge: string;
    location: string;
    education: {
      degree: string;
      institution: string;
      year: string;
      location: string;
    };
    bio: string;
    interests: string[];
    developerMindset: { step: string; desc: string }[];
    socialLinks: {
      github: string;
      linkedin: string;
      email: string;
      resume: string;
    };
  };
  skills: SkillCategory[];
  featuredProjects: Project[];
  otherProjects: Project[];
  timeline: TimelineEntry[];
  currentlyBuilding: { title: string; detail: string }[];
}

export const PORTFOLIO_DATA: PortfolioData = {
  personal: {
    name: 'Soham Magar',
    shortName: 'SM',
    role: '3rd Year AI/ML Student • Full-Stack Developer • Builder',
    headline: 'Building intelligent software that turns ideas into reality.',
    highlightWords: ['AI', 'Software', 'Products'],
    subheadline: '3rd Year B.Tech AIML student building AI-powered products, SaaS platforms, intelligent web applications and experimental systems.',
    statusBadge: 'OPEN TO INTERNSHIPS',
    location: 'Mumbai, Maharashtra, India',
    education: {
      degree: 'B.Tech in Artificial Intelligence & Machine Learning',
      institution: 'Lokmanya Tilak College of Engineering',
      year: '3rd Year B.Tech AIML Student',
      location: 'Mumbai, Maharashtra, India',
    },
    bio: "I'm a 3rd-year Artificial Intelligence & Machine Learning student who enjoys turning ideas into working products. My work spans AI/ML, full-stack development, SaaS, computer vision, automation and developer tools.",
    interests: [
      'Artificial Intelligence',
      'Machine Learning',
      'Full-Stack Development',
      'SaaS Platforms',
      'Computer Vision',
      'Natural Language Processing',
      'Automation Tools',
      'Product Architecture',
    ],
    developerMindset: [
      { step: 'LEARN', desc: 'Absorb core computer science fundamentals, ML principles, and modern framework architectures.' },
      { step: 'BUILD', desc: 'Turn raw concepts into working prototypes, SaaS platforms, and intelligent applications.' },
      { step: 'BREAK', desc: 'Stress-test systems to identify edge cases, performance bottlenecks, and failures.' },
      { step: 'DEBUG', desc: 'Diagnose root causes through systematic trace inspection and code analysis.' },
      { step: 'IMPROVE', desc: 'Refactor logic, optimize queries, and refine UX for seamless operation.' },
      { step: 'SHIP', desc: 'Deploy functional software that solves real problem workflows.' },
    ],
    socialLinks: {
      github: 'https://github.com/soham5022',
      linkedin: 'https://www.linkedin.com/in/sohammagar2308',
      email: 'sohammagar2308@gmail.com',
      resume: '/resume.pdf',
    },
  },

  skills: [
    {
      title: 'LANGUAGES',
      description: 'Core programming languages used for systems, AI models, and web applications.',
      skills: [
        { name: 'Python', badge: 'Core AI/ML' },
        { name: 'Java', badge: 'OOP & Desktop' },
        { name: 'JavaScript', badge: 'ES6+ Web' },
        { name: 'TypeScript', badge: 'Type Safe' },
        { name: 'HTML5', badge: 'Semantic' },
        { name: 'CSS3', badge: 'Modern Styling' },
        { name: 'SQL', badge: 'Relational DB' },
      ],
    },
    {
      title: 'FRONTEND',
      description: 'Modern component-driven web user interfaces and responsive styling.',
      skills: [
        { name: 'React', badge: 'SPA Architecture' },
        { name: 'Vite', badge: 'Fast Bundling' },
        { name: 'Tailwind CSS', badge: 'Utility Styling' },
        { name: 'Responsive Design', badge: 'Mobile First' },
        { name: 'UI/UX Engineering', badge: 'Design System' },
      ],
    },
    {
      title: 'BACKEND / DATABASE',
      description: 'Server logic, APIs, database integration, and authentication systems.',
      skills: [
        { name: 'Node.js', badge: 'Server Runtime' },
        { name: 'Supabase', badge: 'BaaS & Auth' },
        { name: 'PostgreSQL', badge: 'Relational Data' },
        { name: 'REST APIs', badge: 'API Integration' },
      ],
    },
    {
      title: 'AI / ML',
      description: 'Applied machine learning models, NLP, computer vision, and graph analytics.',
      skills: [
        { name: 'Machine Learning', badge: 'Scikit & Models' },
        { name: 'Natural Language Processing', badge: 'spaCy & LLMs' },
        { name: 'Computer Vision', badge: 'OpenCV & Perception' },
        { name: 'Data Analysis', badge: 'Pandas & NumPy' },
        { name: 'AI Assistants', badge: 'Prompt & Agents' },
        { name: 'Graph Analytics', badge: 'NetworkX & Neo4j' },
      ],
    },
    {
      title: 'TOOLS & WORKFLOW',
      description: 'Development environment, version control, and design tools.',
      skills: [
        { name: 'Git', badge: 'Version Control' },
        { name: 'GitHub', badge: 'CI/CD & Code Host' },
        { name: 'VS Code', badge: 'Primary IDE' },
        { name: 'NetBeans', badge: 'Java IDE' },
        { name: 'Figma', badge: 'UI Mockups' },
        { name: 'Canva', badge: 'Visual Assets' },
        { name: 'Cursor', badge: 'AI-assisted Editor' },
      ],
    },
  ],

  featuredProjects: [
    {
      id: 'credlook',
      name: 'Credlook.in',
      category: 'SAAS',
      status: 'BUILT',
      statusLabel: 'Built & Deployed',
      shortDescription: 'AI-powered SaaS platform for creating professional project reports and business documentation.',
      problem: 'Business consultants and entrepreneurs spend hours manually formatting financial projections, CMA data, and DSCR analysis for bank loan applications.',
      solution: 'Built a specialized SaaS platform featuring automated AI document assistance, financial calculation engines, and instant formatted PDF generation.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'AI Engine', 'PDF Generation'],
      githubUrl: 'https://github.com/soham5022',
      liveUrl: '',
      featured: true,
      caseStudy: {
        problemDetailed: 'Creating comprehensive business report documents, Debt Service Coverage Ratio (DSCR) metrics, and Credit Monitoring Arrangement (CMA) financial statements is traditionally tedious, manual, and prone to formatting errors across spreadsheet tools.',
        ideaDetailed: 'Design and deploy a streamlined B2B SaaS web application that provides consultant-oriented templates, dynamic financial calculators, and automated PDF export capabilities.',
        architectureDetailed: 'Built with React and TypeScript on the frontend, styling via Tailwind CSS, backend database and user session management powered by Supabase, and a serverless document assembly engine.',
        technologyDetailed: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'RESTful AI Microservice', 'Client-side PDF Exporter'],
        whatIBuilt: [
          'Full interactive user dashboard with multi-project management',
          'Automated CMA Data & DSCR calculation engine',
          'Customizable business report template renderer',
          'High-density PDF report generation pipeline with clean print typography',
          'Consultant workflow state management',
        ],
        challenges: [
          'Ensuring strict numerical consistency across multi-year balance sheet and profit & loss projections',
          'Rendering structured multi-page PDF documents cleanly across mobile and desktop browsers without page-break glitches',
        ],
        learnings: [
          'Deep practical experience designing production SaaS user onboarding and document generation flows',
          'Optimized React state management for heavy nested financial form data',
        ],
        currentStatusDetailed: 'Built and fully functional as a business report SaaS project prototype.',
      },
    },
    {
      id: 'tracenet',
      name: 'TraceNet / TraceX',
      category: 'AI / ML',
      status: 'PROTOTYPE',
      statusLabel: 'Hackathon Prototype',
      shortDescription: 'AI-powered criminal network analysis system designed to help investigators analyze relationships across multiple evidence sources.',
      problem: 'Law enforcement investigators face vast volumes of fragmented evidence—such as call detail records (CDR), bank statements, vehicle location logs, and incident reports—making manual connection discovery extremely difficult.',
      solution: 'Engineered an intelligence ingestion pipeline that extracts entities via NLP, normalizes identities, constructs multi-layered knowledge graphs, and highlights high-risk network communities.',
      technologies: ['Python', 'spaCy NLP', 'Neo4j', 'NetworkX', 'React', 'Graph Analytics'],
      githubUrl: 'https://github.com/soham5022',
      liveUrl: '',
      featured: true,
      caseStudy: {
        problemDetailed: 'Connecting suspicious entities across disconnected evidence streams (CDR call logs, financial transfers, ANPR license plate scans, and text FIR reports) requires laborious cross-referencing and visual diagramming.',
        ideaDetailed: 'Develop a unified investigation workspace that automatically ingests heterogeneous evidence datasets, performs identity resolution, and computes graph centrality metrics to pinpoint key network nodes.',
        architectureDetailed: 'Python backend ingestion pipeline using spaCy NLP for entity extraction -> NetworkX & Neo4j graph database for topological community detection -> Interactive React graph visualization dashboard.',
        technologyDetailed: ['Python 3.11', 'spaCy NLP', 'Neo4j Graph DB', 'NetworkX', 'React', 'Tailwind CSS', 'Graphviz / Force Graph'],
        whatIBuilt: [
          'Multi-source evidence ingestion module supporting CDR logs, bank transfers, and text FIRs',
          'NLP entity extraction & deduplication engine',
          'Knowledge graph builder computing degree centrality and anomaly scores',
          'Interactive graph canvas allowing investigators to filter node connections and view entity dossiers',
        ],
        challenges: [
          'Disambiguating names, phone aliases, and messy transactional text without false positive entity linkage',
          'Rendering dense graph networks in the browser smoothly without lagging the UI thread',
        ],
        learnings: [
          'Gained deep understanding of graph algorithms, topological metrics, and NLP processing pipelines',
          'Learned how to present complex multi-dimensional data simply for non-technical users',
        ],
        currentStatusDetailed: 'Developed as a hackathon prototype showcasing AI-driven knowledge graph analysis.',
      },
    },
    {
      id: 'dealerpayout',
      name: 'DealerPayout',
      category: 'SAAS',
      status: 'ACTIVE',
      statusLabel: 'Actively Worked On',
      shortDescription: 'SaaS platform concept for car dealerships to manage loan applications, bank/NBFC partners, and payout tracking.',
      problem: 'Car dealerships struggle to track loan application statuses across multiple banking partners and often lose track of due payout commissions.',
      solution: 'Designing a centralized B2B dashboard for loan application lifecycle management, bank partner communication, and automated commission payout tracking.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
      githubUrl: 'https://github.com/soham5022',
      liveUrl: '',
      featured: true,
      caseStudy: {
        problemDetailed: 'Auto dealerships submit finance applications to various banks/NBFCs via fragmented channels, leading to delayed approvals, poor visibility, and uncollected commission payouts.',
        ideaDetailed: 'Build a multi-tenant dealership portal where sales executives can track loan stages, view partner payout slabs, and manage payout disbursements transparently.',
        architectureDetailed: 'React + TypeScript frontend connected to a Supabase relational database with role-based access controls for Dealership Admins, Bank Officers, and Finance Managers.',
        technologyDetailed: ['React 18', 'TypeScript', 'Tailwind CSS', 'Supabase Auth & Database', 'Recharts'],
        whatIBuilt: [
          'Dealership metrics dashboard showing active loan applications and pending payout tallies',
          'Loan application status pipeline with multi-stage progression tracking',
          'Bank partner commission slab configuration module',
          'Payout reconciliation table with exportable audit logs',
        ],
        challenges: [
          'Structuring granular role-based permissions between internal dealership staff and external bank partners',
        ],
        learnings: [
          'Gained hands-on expertise in multi-tenant SaaS schema design and relational status workflows',
        ],
        currentStatusDetailed: 'Actively worked on as a full-stack SaaS platform project.',
      },
    },
    {
      id: 'campusconnect',
      name: 'CampusConnect',
      category: 'WEB',
      status: 'ACTIVE',
      statusLabel: 'Actively Building',
      shortDescription: 'Smart college event and club management platform designed to connect students, clubs, and campus activities.',
      problem: 'College event announcements and club registrations are scattered across unofficial chat groups and social media channels, leading to missed events and poor student participation.',
      solution: 'Building a centralized web platform for students to discover campus events, register seamlessly, and for student clubs to manage member rosters.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'REST APIs'],
      githubUrl: 'https://github.com/soham5022',
      liveUrl: '',
      featured: true,
      caseStudy: {
        problemDetailed: 'Students miss out on valuable technical workshops, cultural fests, and club activities due to unstructured communication across scattered messaging apps.',
        ideaDetailed: 'Develop an official campus event hub featuring an interactive event calendar, club admin portals, instant RSVP passes, and announcement feeds.',
        architectureDetailed: 'Component-driven React web application backed by Node.js RESTful API endpoints and lightweight user storage.',
        technologyDetailed: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'RESTful API'],
        whatIBuilt: [
          'Event discovery feed with date, category, and club filters',
          'Student event registration module generating digital event passes',
          'Club leadership admin portal for posting updates and managing attendee rosters',
          'Planned: Real-time notification updates and student feedback polling',
        ],
        challenges: [
          'Creating a responsive layout optimized for mobile student access during busy campus events',
        ],
        learnings: [
          'Focused on user onboarding UX, clean card layouts, and intuitive navigation flows',
        ],
        currentStatusDetailed: 'Currently in active development with core event discovery and registration working.',
      },
    },
    {
      id: 'personalai',
      name: 'PersonalAI',
      category: 'AI / ML',
      status: 'ACTIVE',
      statusLabel: 'Actively Developed',
      shortDescription: 'Local terminal-based AI assistant designed to interact with models, files, applications, and voice interfaces.',
      problem: 'Cloud AI services lack local context over project files, require internet connectivity, and don\'t provide offline system control tools.',
      solution: 'Created an extensible terminal-based assistant that leverages local LLM engines (Ollama, Llama, Qwen) to query local files, execute system tasks, and provide voice audio feedback.',
      technologies: ['Python', 'Ollama', 'Llama 3', 'Qwen', 'Voice TTS', 'File Search', 'Computer Automation'],
      githubUrl: 'https://github.com/soham5022',
      liveUrl: '',
      featured: true,
      caseStudy: {
        problemDetailed: 'Developers need an offline, privacy-first local AI assistant that can index local codebases, search local files, and run system tasks directly from the terminal.',
        ideaDetailed: 'Build a CLI assistant powered by local open-source models with custom tool routing for system commands, file indexing, and text-to-speech feedback.',
        architectureDetailed: 'Python CLI shell -> Local Ollama inference orchestrator -> Custom tool routing handlers -> Voice audio output synthesizer.',
        technologyDetailed: ['Python 3.10', 'Ollama LLM API', 'Llama 3 & Qwen Models', 'PyTTSx3 Voice Engine', 'Subprocess Automation'],
        whatIBuilt: [
          'Interactive terminal REPL interface with command history and rich syntax formatting',
          'Local codebase indexer enabling semantic search over local markdown and text files',
          'Voice synthesis module for audio responses',
          'System tool execution pipeline for file lookup and basic app launching',
        ],
        challenges: [
          'Managing prompt context windows for fast local inference without high memory overhead',
        ],
        learnings: [
          'Mastered local LLM integration, function calling logic, and command-line UI design in Python',
        ],
        currentStatusDetailed: 'Actively developed local developer tool experiment.',
      },
    },
    {
      id: 'autonomous-ugv',
      name: 'Vision-Based Autonomous UGV',
      category: 'ROBOTICS',
      status: 'PROTOTYPE',
      statusLabel: 'Prototype / Learning Project',
      shortDescription: 'Computer-vision-based autonomous ground vehicle concept for path detection, obstacle avoidance, localization, and navigation.',
      problem: 'Autonomous ground navigation in unstructured outdoor or indoor environments often requires expensive sensors like LiDAR, limiting accessibility for low-cost robotic platforms.',
      solution: 'Developed a vision-first perception and navigation pipeline that utilizes visual geometry and image segmentation to identify traversable paths and steer around obstacles.',
      technologies: ['Computer Vision', 'Python', 'OpenCV', 'Robotics', 'Path Planning', 'SLAM concepts'],
      githubUrl: 'https://github.com/soham5022',
      liveUrl: '',
      featured: true,
      caseStudy: {
        problemDetailed: 'Low-cost robotic ground vehicles need reliable navigation capabilities using simple camera inputs without heavy hardware constraints.',
        ideaDetailed: 'Design a modular computer vision software pipeline that processes camera video frames, identifies path boundaries, detects spatial obstacles, and calculates steering vector outputs.',
        architectureDetailed: 'Monocular Camera Feed -> OpenCV Preprocessing & Color/Edge Segmentation -> Obstacle Distance Estimator -> Visual SLAM Grid Mapper -> Path Planning Steering Controller.',
        technologyDetailed: ['Python', 'OpenCV', 'NumPy', 'Matplotlib (Simulation)', 'Visual Geometry / SLAM Principles'],
        whatIBuilt: [
          'Visual perception pipeline performing real-time road edge and color mask segmentation',
          'Obstacle bounding box detector estimating relative spatial proximity',
          'Path planning algorithm computing safe vector headings for steering control',
          'Simulated navigation visualizer showing real-time camera overlay and path trajectory',
        ],
        challenges: [
          'Handling varying outdoor lighting conditions and shadow noise without breaking path segmentation',
        ],
        learnings: [
          'Gained deep foundational knowledge in computer vision matrix operations, visual SLAM concepts, and robotics path planning',
        ],
        currentStatusDetailed: 'Built as an experimental prototype and learning research project in computer vision robotics.',
      },
    },
  ],

  otherProjects: [
    {
      id: 'grocery-billing',
      name: 'Grocery Billing System',
      category: 'FULL STACK',
      status: 'BUILT',
      statusLabel: 'Built',
      shortDescription: 'Desktop-based grocery billing and inventory management application with a graphical user interface built in Java.',
      problem: 'Small retail shops need lightweight offline billing software with item barcode mapping and receipt generation.',
      solution: 'Created a standalone Java Swing application with SQLite database integration, automated tax calculation, and printable invoice layout.',
      technologies: ['Java', 'NetBeans GUI', 'SQLite', 'Swing'],
      featured: false,
    },
    {
      id: 'travel-tourism',
      name: 'Travel & Tourism Management System',
      category: 'WEB',
      status: 'CONCEPT',
      statusLabel: 'Concept',
      shortDescription: 'Travel management system concept for browsing holiday packages, hotel bookings, and itinerary planning.',
      problem: 'Travelers struggle with fragmented booking processes when organizing multi-city trips.',
      solution: 'Designed a unified portal concept integrating itinerary builder, hotel reservation modules, and pricing breakdown.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'PHP/SQL Concept'],
      featured: false,
    },
    {
      id: 'smart-waste',
      name: 'Smart Waste Segregation IoT',
      category: 'ROBOTICS',
      status: 'PROTOTYPE',
      statusLabel: 'Prototype',
      shortDescription: 'Automated waste segregation concept utilizing sensors and microcontroller logic to separate wet and dry waste.',
      problem: 'Manual waste segregation at municipal collection bins is inefficient and health-hazardous.',
      solution: 'Prototyped a sensor-driven sorting mechanism using moisture and inductive sensors linked to servo actuators.',
      technologies: ['C++', 'Arduino / Microcontroller', 'Sensors', 'Hardware Prototype'],
      featured: false,
    },
    {
      id: 'ai-crop-disease',
      name: 'AI Crop Disease Prediction',
      category: 'AI / ML',
      status: 'PROTOTYPE',
      statusLabel: 'Prototype',
      shortDescription: 'Computer vision model prototype for detecting plant leaf diseases from agricultural photographs.',
      problem: 'Farmers suffer crop losses due to late identification of fungal and bacterial leaf infestations.',
      solution: 'Trained a Convolutional Neural Network (CNN) classifier to diagnose plant diseases and suggest remedial treatments.',
      technologies: ['Python', 'TensorFlow / PyTorch', 'OpenCV', 'CNN Classification'],
      featured: false,
    },
    {
      id: 'ai-oil-spill',
      name: 'AI Oil Spill Detection',
      category: 'AI / ML',
      status: 'PROTOTYPE',
      statusLabel: 'Prototype',
      shortDescription: 'Computer vision and satellite image processing concept for early ocean oil spill anomaly detection.',
      problem: 'Maritime oil leaks cause severe ecological damage if not detected instantly across large oceanic satellite feeds.',
      solution: 'Designed an image segmentation algorithm identifying spectral anomalies in coastal and open ocean satellite feeds.',
      technologies: ['Python', 'OpenCV', 'Image Processing', 'Remote Sensing Concept'],
      featured: false,
    },
    {
      id: 'kabadiwala-connect',
      name: 'Kabadiwala Connect',
      category: 'WEB',
      status: 'CONCEPT',
      statusLabel: 'Concept',
      shortDescription: 'Waste and scrap recycling connection platform concept connecting households with local scrap collectors.',
      problem: 'Household scrap recycling lacks predictable pickup scheduling and transparent material pricing.',
      solution: 'Formulated a web platform design connecting urban households directly with local recycling vendors.',
      technologies: ['React', 'Tailwind CSS', 'Web Architecture'],
      featured: false,
    },
    {
      id: 'satellite-search',
      name: 'Semantic Satellite Image Search',
      category: 'AI / ML',
      status: 'CONCEPT',
      statusLabel: 'Concept',
      shortDescription: 'AI-powered semantic search engine concept over satellite imagery using natural language prompts.',
      problem: 'Querying geographical satellite archives currently requires exact spatial coordinates rather than descriptive text.',
      solution: 'Conceptualized a vision-language embedding model matching natural language queries like "solar farms near rivers" to imagery.',
      technologies: ['Python', 'CLIP Embeddings', 'Vector Database Concept', 'GIS'],
      featured: false,
    },
    {
      id: 'cv-integrity',
      name: 'Computer Vision Integrity Assurance',
      category: 'ROBOTICS',
      status: 'CONCEPT',
      statusLabel: 'Concept',
      shortDescription: 'Research concept for verifying camera feed tampering, lens obstruction, and video frame drop anomalies in security systems.',
      problem: 'CCTV and security cameras can be physical tampered with without triggering automated system alerts.',
      solution: 'Designed a real-time frame consistency analyzer detecting sudden blur, illumination shifts, and static image freezes.',
      technologies: ['Python', 'OpenCV', 'Video Analytics Concept'],
      featured: false,
    },
    {
      id: 'tourist-safety',
      name: 'Smart Tourist Safety Monitoring',
      category: 'AI / ML',
      status: 'CONCEPT',
      statusLabel: 'Concept',
      shortDescription: 'AI-based safety monitoring system concept for high-density tourist locations.',
      problem: 'Overcrowding and restricted zone entry in high-density tourist spots cause safety hazards.',
      solution: 'Conceptualized a multi-camera crowd density tracker issuing automated alerts for boundary breaches.',
      technologies: ['Python', 'Computer Vision', 'Density Estimation Concept'],
      featured: false,
    },
    {
      id: 'pii-detection',
      name: 'PII Detection System',
      category: 'AI / ML',
      status: 'CONCEPT',
      statusLabel: 'Concept',
      shortDescription: 'Automated personally identifiable information (PII) detection and redacting pipeline for enterprise documents.',
      problem: 'Accidental leakage of Aadhaar, PAN, phone numbers, and financial details in uploaded customer documents.',
      solution: 'Formulated a regex + NLP NER pipeline for scanning PDFs and automatically applying visual redaction masks.',
      technologies: ['Python', 'Regex', 'spaCy NER', 'PDF Redaction'],
      featured: false,
    },
    {
      id: 'timetable-generator',
      name: 'AI Timetable Generator',
      category: 'AI / ML',
      status: 'CONCEPT',
      statusLabel: 'Concept',
      shortDescription: 'Automated timetable generation algorithm solving complex classroom, faculty, and subject constraints.',
      problem: 'Manual academic timetable scheduling involves dozens of conflicting constraint variables.',
      solution: 'Designed a constraint-satisfaction constraint solver producing optimized conflict-free schedules.',
      technologies: ['Python', 'Constraint Programming / Genetic Algorithms'],
      featured: false,
    },
    {
      id: 'internship-recommender',
      name: 'Internship Recommendation Engine',
      category: 'AI / ML',
      status: 'CONCEPT',
      statusLabel: 'Concept',
      shortDescription: 'AI-based internship recommendation engine matching student skill vectors with technical job postings.',
      problem: 'Students waste time applying for irrelevantly matched job listings that do not align with their actual skill sets.',
      solution: 'Conceptualized a vector similarity model matching candidate resume skill profiles to structured job requirements.',
      technologies: ['Python', 'TF-IDF / Vector Search', 'Scikit-Learn Concept'],
      featured: false,
    },
    {
      id: 'rail-madad',
      name: 'Rail Madad Complaint Management',
      category: 'WEB',
      status: 'CONCEPT',
      statusLabel: 'Concept',
      shortDescription: 'Smart complaint triage and management portal concept for railway passenger assistance.',
      problem: 'Passenger complaints get delayed when submitted without automatic categorization or urgency routing.',
      solution: 'Designed an intelligent ticket routing system concept categorizing passenger grievances by priority.',
      technologies: ['React', 'Node.js Concept', 'REST APIs'],
      featured: false,
    },
    {
      id: 'student-ai-assistant',
      name: 'Student AI Assistant',
      category: 'AI / ML',
      status: 'CONCEPT',
      statusLabel: 'Concept',
      shortDescription: 'AI study assistant concept for summarizing lecture notes, generating practice quizzes, and organizing study plans.',
      problem: 'Students spend excessive time manually summarizing lengthy textbook chapters and slide decks.',
      solution: 'Conceptualized an AI study copilot that digests lecture PDFs into flashcards and concise bullet summaries.',
      technologies: ['Python', 'LLM Summarization Concept', 'React UI'],
      featured: false,
    },
  ],

  timeline: [
    {
      period: '2024 – 2025',
      title: 'Foundational Development & Exploration',
      organization: 'Self-Directed & Academics',
      description: 'Built core programming foundations in Python, Java, and modern JavaScript. Explored algorithms, data structures, and computer science fundamentals.',
      highlights: [
        'Mastered Object-Oriented Programming (OOP) in Java and Python',
        'Built initial desktop applications and GUI prototypes',
        'Started exploring web development fundamentals (HTML, CSS, JS)',
      ],
    },
    {
      period: '2025',
      title: 'Web Apps, AI/ML Experiments & College Projects',
      organization: 'Lokmanya Tilak College of Engineering',
      description: 'Expanded into full-stack web development with React and Node.js. Began practical experiments in machine learning, computer vision, and local AI tooling.',
      highlights: [
        'Developed full-stack web application prototypes',
        'Participated in hackathons and technical project competitions',
        'Explored NLP with spaCy and computer vision with OpenCV',
      ],
    },
    {
      period: '2025 – 2026',
      title: 'Product Engineering & Systems Development',
      organization: 'Featured Projects & Research',
      description: 'Architected and built real-world SaaS platforms and intelligent systems including Credlook, TraceNet, DealerPayout, PersonalAI, and autonomous UGV concepts.',
      highlights: [
        'Built & deployed Credlook business document SaaS platform prototype',
        'Architected TraceNet multi-source criminal network analysis system prototype',
        'Developed PersonalAI local terminal assistant with Ollama LLMs',
      ],
    },
    {
      period: 'CURRENT',
      title: '3rd Year B.Tech AIML Student & Active Builder',
      organization: 'Open for Internships',
      description: 'Building increasingly complete AI, SaaS and full-stack projects while preparing for internships and real-world engineering opportunities.',
      highlights: [
        'Available for Software Development & AI/ML Internships',
        'Refining full-stack SaaS & computer vision projects',
        'Open for collaborative technical opportunities and hackathons',
      ],
      current: true,
    },
  ],

  currentlyBuilding: [
    { title: 'AI-Powered Products', detail: 'Exploring local LLM orchestration and automated document extraction engines.' },
    { title: 'Full-Stack SaaS', detail: 'Refining B2B multi-tenant dashboards with React, TypeScript, and Supabase.' },
    { title: 'Developer Tools', detail: 'Enhancing local CLI assistants and automated workflow tools.' },
    { title: 'Computer Vision Experiments', detail: 'Building visual path detection and visual SLAM perception algorithms.' },
  ],
};
