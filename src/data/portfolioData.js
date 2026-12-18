export const profile = {
  name: 'Haricharan Pampad',
  role: 'AI/ML & Full-Stack Engineer',
  headline: 'CSE (AI & ML) Undergraduate building Hybrid RAG Systems, FastAPI Backends & LLM Apps',
  statusBadge: 'Available for Internships',
  location: 'Hyderabad, Telangana, India',
  phone: '+91 6303477336',
  email: 'haricharan4234@gmail.com',
  summary:
    'CSE (AI & ML) undergraduate with strong foundations in Python, OOP, DSA, and backend API engineering. Hands-on experience building hybrid RAG pipelines (Dense, BM25, Reciprocal Rank Fusion), RAG evaluation engines (Hit Rate@k, MRR@k, LLM-as-a-Judge), FastAPI REST backends with Pydantic validation, and LLM tool-calling apps with rule-based fallbacks.',
  resumeUrl: `${import.meta.env.BASE_URL}Haricharan_Python_AI_Intern_Tailored_v3.docx`,
  resumeFilename: 'Haricharan_Pampad_Resume.docx',
  links: {
    github: 'https://github.com/Haricharanpampad',
    githubRepos: 'https://github.com/Haricharanpampad?tab=repositories',
    linkedin: 'https://www.linkedin.com/in/haricharan-pampad-882bb439a',
  },
};

export const projectCategories = ['All', 'AI / GenAI', 'Full-Stack', 'Data & Analytics'];

export const projects = [
  {
    id: 'rageval',
    title: 'RAGEval — Local Hybrid RAG & Evaluation Lab',
    period: 'Sep 2026 – Oct 2026',
    categories: ['AI / GenAI', 'Full-Stack'],
    shortDescription:
      'Modular local RAG pipeline with Dense, BM25, and Reciprocal Rank Fusion retrieval, paired with an automated Hit Rate@k, MRR@k, and LLM-as-a-Judge evaluation engine.',
    problem:
      'Evaluating retrieval and generation quality across local document pipelines requires comparing dense, lexical, and hybrid strategies with repeatable quantitative metrics.',
    architecture:
      'Built a PyPDF extraction and overlapping chunking pipeline (500-char chunks, 50-char overlap) using all-MiniLM-L6-v2 embeddings and persistent ChromaDB storage. Implemented Dense, BM25Okapi, and Hybrid (Reciprocal Rank Fusion) retrieval behind a 6-endpoint FastAPI backend (/upload, /ingest, /ask, /compare, /evaluate, /health) with Pydantic schemas and async multi-PDF uploads, paired with a Streamlit and Plotly dashboard.',
    outcomes: [
      'Automated Hit Rate@k and MRR@k retrieval evaluation alongside local Ollama (llama3.2) LLM-as-a-Judge scoring for Faithfulness and Answer Relevance (0.0–1.0) with JSON parsing and rationales.',
      'Delivered a 6-endpoint FastAPI REST service with Pydantic validation and HTTP exception handling.',
      'Interactive Streamlit + Plotly dashboard for comparing retrieval modes and inspecting evaluation metrics.',
    ],
    techStack: [
      'Python',
      'FastAPI',
      'Pydantic',
      'ChromaDB',
      'Sentence-Transformers',
      'BM25 (rank-bm25)',
      'Ollama (llama3.2)',
      'Streamlit',
      'Plotly',
      'Hybrid RAG',
      'RAG Evaluation',
      'REST APIs',
    ],
    githubUrl: 'https://github.com/Haricharanpampad?tab=repositories',
    liveUrl: null,
  },
  {
    id: 'finsight',
    title: 'FinSight — AI Financial Analytics Platform',
    period: 'Nov 2026',
    categories: ['AI / GenAI', 'Full-Stack', 'Data & Analytics'],
    shortDescription:
      'FastAPI and Next.js financial analytics platform combining Gemini API tool calling with SQL and Pandas pipelines for revenue, expense, and what-if scenario analysis.',
    problem:
      'Natural-language financial queries need structured, reliable analytical outputs even when LLM tool-calling responses vary or encounter edge cases.',
    architecture:
      'Developed FastAPI backend services integrating Gemini API LLM capabilities with SQL and Pandas pipelines for revenue, expense, and what-if scenario analytics, connected to a Next.js frontend.',
    outcomes: [
      'Implemented LLM tool calling backed by a deterministic rule-based fallback to ensure graceful degradation and reliable structured outputs across analytical queries.',
      'Unified SQL querying and Pandas transformations for financial revenue, expense, and scenario modeling.',
    ],
    techStack: [
      'Python',
      'FastAPI',
      'SQL',
      'Pandas',
      'Gemini API',
      'Next.js',
      'LLM Tool Calling',
      'REST APIs',
    ],
    githubUrl: 'https://github.com/Haricharanpampad?tab=repositories',
    liveUrl: null,
  },
  {
    id: 'face-mask-gender',
    title: 'Real-Time Face Mask & Gender Detection',
    period: 'Oct 2026 – Nov 2026',
    categories: ['AI / GenAI', 'Data & Analytics'],
    shortDescription:
      'Multi-output CNN trained on UTKFace for simultaneous face mask and gender classification with live OpenCV webcam inference and an interactive evaluation GUI.',
    problem:
      'Running simultaneous face mask and gender classification in real time from a single lightweight model with immediate visual feedback.',
    architecture:
      'Trained a multi-output Convolutional Neural Network (CNN) in TensorFlow/Keras on the UTKFace dataset, and integrated OpenCV live webcam capture with an interactive evaluation GUI.',
    outcomes: [
      'Achieved 81% validation accuracy across simultaneous face mask and gender classification.',
      'Built real-time OpenCV webcam inference coupled with an interactive evaluation GUI.',
    ],
    techStack: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'UTKFace'],
    githubUrl: 'https://github.com/Haricharanpampad?tab=repositories',
    liveUrl: null,
  },
];

export const skillCategories = [
  {
    id: 'languages',
    title: 'Languages & CS Fundamentals',
    skills: [
      { name: 'Python', matchTokens: ['Python'] },
      { name: 'SQL', matchTokens: ['SQL'] },
      { name: 'Java', matchTokens: ['Java'] },
      { name: 'OOP', matchTokens: ['OOP'] },
      { name: 'DSA', matchTokens: ['DSA'] },
      { name: 'DBMS', matchTokens: ['DBMS'] },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI / ML & GenAI',
    skills: [
      { name: 'LLMs', matchTokens: ['Ollama (llama3.2)', 'Gemini API', 'LLM Tool Calling', 'Hybrid RAG'] },
      { name: 'Hybrid RAG (Dense + BM25 + RRF)', matchTokens: ['Hybrid RAG', 'BM25 (rank-bm25)', 'ChromaDB'] },
      { name: 'Document Chunking', matchTokens: ['Hybrid RAG'] },
      { name: 'Sentence-Transformers (all-MiniLM-L6-v2)', matchTokens: ['Sentence-Transformers'] },
      { name: 'RAG Evaluation (Hit Rate@k, MRR@k, LLM-as-a-Judge)', matchTokens: ['RAG Evaluation'] },
      { name: 'Prompt Engineering', matchTokens: ['Gemini API', 'Ollama (llama3.2)'] },
      { name: 'LLM Tool Calling', matchTokens: ['LLM Tool Calling'] },
      { name: 'Gemini API', matchTokens: ['Gemini API'] },
      { name: 'Ollama (llama3.2)', matchTokens: ['Ollama (llama3.2)'] },
      { name: 'TensorFlow', matchTokens: ['TensorFlow'] },
      { name: 'Keras', matchTokens: ['Keras'] },
      { name: 'PyTorch', matchTokens: ['PyTorch'] },
      { name: 'Scikit-learn', matchTokens: ['Scikit-learn'] },
      { name: 'OpenCV', matchTokens: ['OpenCV'] },
    ],
  },
  {
    id: 'web-backend',
    title: 'Web & Backend',
    skills: [
      { name: 'FastAPI', matchTokens: ['FastAPI'] },
      { name: 'Pydantic', matchTokens: ['Pydantic'] },
      { name: 'Uvicorn', matchTokens: ['FastAPI'] },
      { name: 'REST APIs', matchTokens: ['REST APIs', 'FastAPI'] },
      { name: 'Node.js', matchTokens: ['Node.js'] },
      { name: 'Next.js', matchTokens: ['Next.js'] },
      { name: 'Streamlit', matchTokens: ['Streamlit'] },
      { name: 'Plotly', matchTokens: ['Plotly'] },
    ],
  },
  {
    id: 'databases-devops',
    title: 'Databases & DevOps',
    skills: [
      { name: 'ChromaDB', matchTokens: ['ChromaDB'] },
      { name: 'PostgreSQL', matchTokens: ['SQL'] },
      { name: 'MySQL', matchTokens: ['SQL'] },
      { name: 'Docker', matchTokens: ['Docker'] },
      { name: 'Docker Compose', matchTokens: ['Docker'] },
      { name: 'Git', matchTokens: ['Git'] },
      { name: 'GitHub', matchTokens: ['GitHub'] },
      { name: 'Pandas', matchTokens: ['Pandas'] },
      { name: 'NumPy', matchTokens: ['NumPy'] },
    ],
  },
];

export const timelineItems = [
  {
    id: 'zippyeats',
    type: 'experience',
    title: 'Startup (Ongoing Project) — Zippyeats',
    organization: 'MLR Institute of Technology, Hyderabad',
    period: 'Jan 2026 – Present',
    badge: 'Startup / Ongoing',
    highlights: [
      'Architecting a navigation-based food pre-ordering platform for along-route pre-arrival pickup using a Node.js/JavaScript backend (server.js), data seeding scripts (seed.js), and environment-based configuration.',
      'Built multi-role web modules covering customer ordering, user authentication, restaurant signup and admin management, kitchen order views, and an interactive route/order simulator (simulator.html).',
      'Integrated the Google Maps API for geospatial restaurant discovery along destination routes, predictive ETA estimation, and traffic-aware pre-arrival order scheduling.',
      'Developing a voice-enabled AI assistant acting as a hands-free booking agent to support voice-driven food pre-ordering.',
    ],
    tags: ['Node.js', 'JavaScript', 'Google Maps API', 'Voice AI Assistant'],
  },
  {
    id: 'sks-industries',
    type: 'experience',
    title: 'Freelance Web Developer — SKS Industries',
    organization: 'Pitlam',
    period: 'May 2026',
    badge: 'Freelance',
    highlights: [
      "Designed, built, and deployed a responsive corporate business website presenting the company's product catalog, services, and direct contact details online.",
      'Collaborated directly with business stakeholders to gather operational requirements, organize portfolio content into a clear navigation layout, and ensure responsive cross-device usability.',
      'Managed end-to-end delivery from requirement scoping and interface structuring through live deployment and content updates.',
    ],
    tags: ['Responsive Web Design', 'Stakeholder Collaboration', 'End-to-End Delivery'],
  },
  {
    id: 'btech',
    type: 'education',
    title: 'B.Tech, Computer Science and Engineering (AI & ML)',
    organization: 'MLR Institute of Technology',
    period: '2024 – 2028',
    badge: 'CGPA: 8.0/10',
    highlights: [
      'Core foundations in Python, Object-Oriented Programming (OOP), Data Structures & Algorithms (DSA), and Database Management Systems (DBMS).',
    ],
    tags: ['AI & ML', 'Python', 'OOP', 'DSA', 'DBMS'],
  },
  {
    id: 'senior-secondary',
    type: 'education',
    title: 'Senior Secondary (XII), Science',
    organization: 'Narayana Junior College',
    period: '2024',
    badge: '90.20%',
    highlights: [],
    tags: ['Science'],
  },
  {
    id: 'secondary',
    type: 'education',
    title: 'Secondary School (X)',
    organization: 'ZPHS Boys, Pitlam',
    period: '2022',
    badge: '95%',
    highlights: [],
    tags: ['SSC'],
  },
];

export const certifications = [
  {
    id: 'oracle-agentic-ai',
    title: 'Oracle Agentic AI Foundations Associate',
    issuer: 'Oracle',
    category: 'Agentic AI',
  },
  {
    id: 'microsoft-genai',
    title: 'Career Essentials in Generative AI',
    issuer: 'Microsoft',
    category: 'Generative AI',
  },
  {
    id: 'google-mlcc',
    title: 'Machine Learning Crash Course',
    issuer: 'Google',
    category: 'Machine Learning',
  },
  {
    id: 'deloitte-data-analytics',
    title: 'Deloitte Data Analytics Job Simulation',
    issuer: 'Deloitte (Forage)',
    category: 'Data Analytics',
  },
];
