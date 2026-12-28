export const profile = {
  name: 'Paras Funde',
  email: 'parasfunde9@gmail.com',
  phone: '+91 76668 82485',
  phoneRaw: '+917666882485',
  linkedin: 'https://linkedin.com/in/parasfunde',
  github: 'https://github.com/Parasfunde21',
};

export const projects = [
  {
    id: 'pulseops', label: 'DevOps platform', title: 'PulseOps', image: 'pulseops.png', repo: 'pulseops',
    summary: 'An observability and incident management platform that puts service health, code activity and metrics in one place.',
    points: ['Background health checks with exponential-backoff retries', 'HMAC-verified GitHub webhooks', 'CI pipeline for linting, tests, builds and Docker images'],
    tags: ['TypeScript', 'React', 'Node.js', 'MongoDB', 'Redis', 'BullMQ', 'Prometheus', 'Grafana'],
    overview: 'PulseOps helps a developer watch services and follow what changed in their code from one place.',
    problem: 'When a service fails, the clues are often split across health checks, deployment events, commits and dashboards. Slow checks can also block an API if they run inside a request.',
    flow: ['Health check is queued in Redis', 'BullMQ worker runs it', 'Failures retry with backoff', 'Job status is tracked', 'Prometheus collects metrics', 'Grafana displays them'],
    built: ['Asynchronous health checks with job-status tracking and up to 3 retries using exponential backoff', 'GitHub webhooks for push and deployment events, verified with HMAC SHA-256 signatures', 'Repository and recent-commit inspection through the GitHub REST API', 'Monitoring of request rate, 5xx errors, p95 latency and background jobs', 'GitHub Actions CI for linting, type checks, tests, production builds and Docker image validation'],
    skills: [['TypeScript and React', 'Typed code and the user interface.'], ['Node.js, Express.js and MongoDB', 'The API and the data store.'], ['Redis and BullMQ', 'A job queue that runs checks in the background.'], ['HMAC SHA-256', 'Confirms a webhook was signed with the shared secret before it is trusted.'], ['Prometheus and Grafana', 'Collect metrics and turn them into dashboards.'], ['Docker and GitHub Actions', 'Repeatable builds and automatic checks on changes.']],
    why: 'It shows backend reliability practices: retries, verified integrations, monitoring and continuous integration.',
  },
  {
    id: 'rag', label: 'Applied AI · Team lead', title: 'Query-Aware Adaptive Hybrid RAG', image: 'adaptive-rag.png', repo: 'adaptive-hybrid-rag',
    summary: 'A question-answering framework that balances keyword and semantic search differently for every query.',
    points: ['Leading a 4-member team and owning the RAG pipeline', 'Authentication, document upload and saved chat history', 'Retrieval methods benchmarked on 1,000 queries across 4 domains'],
    tags: ['Python', 'FastAPI', 'React', 'ChromaDB', 'Sentence Transformers', 'Ollama'],
    overview: 'A final-year, research-based project on domain-specific question answering. Paras leads a 4-member team and owns the RAG pipeline.',
    problem: 'Keyword search (BM25) is strong on exact terms, while dense retrieval is strong on meaning. A fixed mix of the two treats every question the same way.',
    flow: ['Documents are uploaded', 'Question arrives', 'Per-query weights are set', 'BM25 and dense search run', 'Results are combined', 'An answer is generated'],
    built: ['A retrieval pipeline that weights BM25 and dense retrieval for each query', 'A React and FastAPI application with authentication, document upload and saved chat history', 'Benchmarks of retrieval methods on 1,000 queries, with results across 4 domains'],
    skills: [['Python and FastAPI', 'The backend and the pipeline.'], ['React and JavaScript', 'The chat and upload interface.'], ['rank-bm25', 'Keyword-based scoring.'], ['Sentence Transformers and ChromaDB', 'Turn text into embeddings and search them by meaning.'], ['scikit-learn and SQLite', 'Machine learning utilities and local data storage.'], ['Ollama', 'Runs language models locally.']],
    why: 'It combines research with a working application, and team leadership with hands-on ownership.',
  },
  {
    id: 'staynest', label: 'MERN application', title: 'StayNest', image: 'staynest.png', repo: 'staynest-booking-app',
    summary: 'A travel platform for discovering accommodations and nearby restaurants.',
    points: ['Secure user authentication and REST APIs', 'MongoDB-backed application data', 'Responsive interface for desktop and mobile'],
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    overview: 'A full-stack travel platform that helps people find places to stay and restaurants nearby.',
    problem: 'Travellers often search for a stay and for food nearby in separate places.',
    flow: ['User signs in securely', 'React interface sends a request', 'Express REST API handles it', 'MongoDB stores and returns data', 'Results show on any screen'],
    built: ['Discovery of accommodations and nearby restaurants', 'Secure user authentication and RESTful APIs', 'MongoDB integration as the application database', 'A responsive interface for desktop and mobile', 'Frontend and backend integrated into one application'],
    skills: [['React.js', 'Responsive user interface.'], ['Node.js and Express.js', 'REST APIs and authentication.'], ['MongoDB', 'Application data.'], ['Git', 'Version control.']],
    why: 'It covers the whole path of a web application, from screen to database.',
  },
];

export const skills = {
  Languages: ['JavaScript', 'TypeScript', 'Python', 'C++', 'SQL'],
  Frontend: ['React.js', 'React Native', 'HTML', 'CSS', 'Tailwind CSS'],
  Backend: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs'],
  Databases: ['MongoDB', 'PostgreSQL', 'MySQL', 'SQLite', 'Supabase'],
  DevOps: ['Docker', 'GitHub Actions', 'Redis', 'BullMQ', 'Prometheus', 'Grafana'],
  'Tools and AI': ['Git', 'GitHub', 'AWS', 'Vercel', 'Postman', 'Figma', 'FlutterFlow', 'RAG', 'Hybrid Retrieval', 'ChromaDB'],
};

export const achievements = [
  ['100+', 'LeetCode problems', 'Data structures and algorithms problems solved.'],
  ['1st yr', 'Academic Excellence Award', 'Recognised for academic performance, CSE, GHRCEMN (2023–24).'],
  ['Winner', 'Brand Forge UI Design Contest', 'Creativity Club, second year. Designed a user-centric interface.'],
];

export const certifications = [
  ['Software Testing', 'NPTEL'],
  ['AI Fundamentals: Foundations for Understanding AI', 'Cisco Networking Academy, September 2026'],
];
