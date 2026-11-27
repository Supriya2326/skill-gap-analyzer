// Comprehensive skill keyword database for resume parsing
// Each entry maps aliases/variations to a canonical skill name

export interface SkillKeyword {
  canonical: string;
  aliases: string[];
  category: string;
}

export const SKILL_KEYWORDS: SkillKeyword[] = [
  // Programming Languages
  { canonical: 'JavaScript', aliases: ['javascript', 'js', 'es6', 'ecmascript', 'vanilla js'], category: 'Programming' },
  { canonical: 'TypeScript', aliases: ['typescript', 'ts'], category: 'Programming' },
  { canonical: 'Python', aliases: ['python', 'py', 'python3'], category: 'Programming' },
  { canonical: 'Java', aliases: ['java', 'jdk', 'j2ee'], category: 'Programming' },
  { canonical: 'C++', aliases: ['c++', 'cpp', 'c plus plus'], category: 'Programming' },
  { canonical: 'C', aliases: ['c language', 'c programming', 'clang'], category: 'Programming' },
  { canonical: 'C#', aliases: ['c#', 'csharp', '.net core', 'dotnet'], category: 'Programming' },
  { canonical: 'Go', aliases: ['golang', 'go language'], category: 'Programming' },
  { canonical: 'Rust', aliases: ['rust', 'rustlang'], category: 'Programming' },
  { canonical: 'Ruby', aliases: ['ruby', 'rb'], category: 'Programming' },
  { canonical: 'PHP', aliases: ['php', 'laravel', 'symfony'], category: 'Programming' },
  { canonical: 'Swift', aliases: ['swift', 'swiftlang'], category: 'Programming' },
  { canonical: 'Kotlin', aliases: ['kotlin', 'kt'], category: 'Programming' },
  { canonical: 'R', aliases: ['r programming', 'r language', 'rstats'], category: 'Programming' },
  { canonical: 'Scala', aliases: ['scala'], category: 'Programming' },
  { canonical: 'Bash', aliases: ['bash', 'shell', 'shell scripting', 'sh', 'zsh'], category: 'Scripting' },

  // Markup & Styling
  { canonical: 'HTML', aliases: ['html', 'html5', 'semantic html', 'markup'], category: 'Markup' },
  { canonical: 'CSS', aliases: ['css', 'css3', 'cascading style sheets'], category: 'Styling' },
  { canonical: 'Tailwind CSS', aliases: ['tailwind', 'tailwindcss', 'tailwind css'], category: 'Styling' },
  { canonical: 'SASS', aliases: ['sass', 'scss', 'less'], category: 'Styling' },
  { canonical: 'Bootstrap', aliases: ['bootstrap', 'bootstrap css'], category: 'Styling' },

  // Frameworks & Libraries
  { canonical: 'React', aliases: ['react', 'reactjs', 'react.js', 'jsx', 'react js'], category: 'Framework' },
  { canonical: 'React Native', aliases: ['react native', 'react-native'], category: 'Framework' },
  { canonical: 'Vue', aliases: ['vue', 'vuejs', 'vue.js', 'vue js'], category: 'Framework' },
  { canonical: 'Angular', aliases: ['angular', 'angularjs', 'angular.js', 'angular js'], category: 'Framework' },
  { canonical: 'Svelte', aliases: ['svelte', 'sveltekit'], category: 'Framework' },
  { canonical: 'Next.js', aliases: ['next.js', 'nextjs', 'next js'], category: 'Framework' },
  { canonical: 'Node.js', aliases: ['node.js', 'nodejs', 'node js', 'node'], category: 'Runtime' },
  { canonical: 'Express', aliases: ['express', 'express.js', 'expressjs'], category: 'Framework' },
  { canonical: 'NestJS', aliases: ['nestjs', 'nest.js', 'nest js'], category: 'Framework' },
  { canonical: 'Django', aliases: ['django'], category: 'Framework' },
  { canonical: 'Flask', aliases: ['flask'], category: 'Framework' },
  { canonical: 'FastAPI', aliases: ['fastapi', 'fast api'], category: 'Framework' },
  { canonical: 'Spring Boot', aliases: ['spring boot', 'springboot', 'spring'], category: 'Framework' },
  { canonical: 'Rails', aliases: ['rails', 'ruby on rails', 'ror'], category: 'Framework' },
  { canonical: 'Redux', aliases: ['redux', 'redux toolkit'], category: 'State' },
  { canonical: 'GraphQL', aliases: ['graphql', 'apollo', 'apollo graphql'], category: 'Backend' },

  // Backend & APIs
  { canonical: 'REST APIs', aliases: ['rest', 'rest api', 'restful', 'restful api', 'rest apis', 'api', 'apis'], category: 'Backend' },
  { canonical: 'Microservices', aliases: ['microservices', 'microservice', 'micro-services', 'micro services'], category: 'Architecture' },
  { canonical: 'Authentication', aliases: ['authentication', 'auth', 'oauth', 'jwt', 'oauth2', 'sso', 'single sign on'], category: 'Security' },
  { canonical: 'WebSockets', aliases: ['websocket', 'websockets', 'socket.io', 'socket io'], category: 'Backend' },

  // Databases
  { canonical: 'SQL', aliases: ['sql', 'structured query language', 'queries'], category: 'Database' },
  { canonical: 'PostgreSQL', aliases: ['postgresql', 'postgres', 'pg'], category: 'Database' },
  { canonical: 'MySQL', aliases: ['mysql', 'maria db', 'mariadb'], category: 'Database' },
  { canonical: 'MongoDB', aliases: ['mongodb', 'mongo', 'mongoose'], category: 'Database' },
  { canonical: 'Redis', aliases: ['redis', 'in-memory cache', 'caching'], category: 'Database' },
  { canonical: 'SQLite', aliases: ['sqlite'], category: 'Database' },
  { canonical: 'DynamoDB', aliases: ['dynamodb', 'dynamo db'], category: 'Database' },
  { canonical: 'Firebase', aliases: ['firebase', 'firestore', 'firestore database'], category: 'Backend' },
  { canonical: 'Supabase', aliases: ['supabase'], category: 'Backend' },

  // DevOps & Cloud
  { canonical: 'Docker', aliases: ['docker', 'containerization', 'containers', 'docker compose'], category: 'DevOps' },
  { canonical: 'Kubernetes', aliases: ['kubernetes', 'k8s'], category: 'DevOps' },
  { canonical: 'CI/CD', aliases: ['ci/cd', 'cicd', 'ci cd', 'continuous integration', 'continuous deployment', 'continuous delivery', 'jenkins', 'github actions', 'gitlab ci', 'circleci'], category: 'DevOps' },
  { canonical: 'AWS', aliases: ['aws', 'amazon web services', 'ec2', 's3', 'lambda', 'amazon aws'], category: 'Cloud' },
  { canonical: 'Azure', aliases: ['azure', 'microsoft azure'], category: 'Cloud' },
  { canonical: 'GCP', aliases: ['gcp', 'google cloud', 'google cloud platform'], category: 'Cloud' },
  { canonical: 'Terraform', aliases: ['terraform', 'infrastructure as code', 'iac'], category: 'Infrastructure' },
  { canonical: 'Ansible', aliases: ['ansible'], category: 'Infrastructure' },
  { canonical: 'Linux', aliases: ['linux', 'ubuntu', 'debian', 'centos', 'unix'], category: 'OS' },
  { canonical: 'Nginx', aliases: ['nginx', 'reverse proxy'], category: 'DevOps' },
  { canonical: 'Monitoring', aliases: ['monitoring', 'prometheus', 'grafana', 'datadog', 'observability', 'alerting'], category: 'Operations' },
  { canonical: 'Prometheus', aliases: ['prometheus'], category: 'Operations' },

  // Tools
  { canonical: 'Git', aliases: ['git', 'github', 'gitlab', 'bitbucket', 'version control'], category: 'Tools' },
  { canonical: 'Webpack', aliases: ['webpack', 'bundler', 'module bundler'], category: 'Tools' },
  { canonical: 'Vite', aliases: ['vite'], category: 'Tools' },
  { canonical: 'Jira', aliases: ['jira', 'atlassian'], category: 'Tools' },

  // Data Science & ML
  { canonical: 'Machine Learning', aliases: ['machine learning', 'ml', 'ai', 'artificial intelligence', 'deep learning', 'neural networks', 'neural network'], category: 'AI/ML' },
  { canonical: 'Pandas', aliases: ['pandas', 'dataframe'], category: 'Tools' },
  { canonical: 'NumPy', aliases: ['numpy', 'numerical python'], category: 'Tools' },
  { canonical: 'Scikit-learn', aliases: ['scikit-learn', 'sklearn', 'scikit learn'], category: 'AI/ML' },
  { canonical: 'TensorFlow', aliases: ['tensorflow', 'tf'], category: 'AI/ML' },
  { canonical: 'PyTorch', aliases: ['pytorch', 'torch'], category: 'AI/ML' },
  { canonical: 'Statistics', aliases: ['statistics', 'statistical analysis', 'statistical modeling', 'probability'], category: 'Math' },
  { canonical: 'Data Visualization', aliases: ['data visualization', 'dataviz', 'data viz', 'charting'], category: 'Visualization' },
  { canonical: 'Tableau', aliases: ['tableau'], category: 'Visualization' },
  { canonical: 'Power BI', aliases: ['power bi', 'powerbi'], category: 'Visualization' },
  { canonical: 'Data Analysis', aliases: ['data analysis', 'data analytics', 'data analyst', 'analytics'], category: 'Analytics' },
  { canonical: 'NLP', aliases: ['nlp', 'natural language processing', 'natural language'], category: 'AI/ML' },

  // Design
  { canonical: 'Figma', aliases: ['figma'], category: 'Tools' },
  { canonical: 'Wireframing', aliases: ['wireframing', 'wireframe', 'wireframes', 'mockup', 'mockups'], category: 'Design' },
  { canonical: 'Prototyping', aliases: ['prototyping', 'prototype', 'prototypes'], category: 'Design' },
  { canonical: 'User Research', aliases: ['user research', 'user interviews', 'ux research', 'user testing'], category: 'Research' },
  { canonical: 'Usability Testing', aliases: ['usability testing', 'usability test'], category: 'Research' },
  { canonical: 'Information Architecture', aliases: ['information architecture', 'ia', 'content structure'], category: 'Design' },
  { canonical: 'Interaction Design', aliases: ['interaction design', 'ixd', 'interaction'], category: 'Design' },
  { canonical: 'Visual Design', aliases: ['visual design', 'graphic design', 'ui design', 'visual'], category: 'Design' },
  { canonical: 'Design Systems', aliases: ['design system', 'design systems', 'component library'], category: 'Design' },
  { canonical: 'Mobile UI Design', aliases: ['mobile ui', 'mobile design', 'mobile interface'], category: 'Design' },
  { canonical: 'Animations', aliases: ['animation', 'animations', 'motion design', 'framer motion'], category: 'UI' },

  // Quality
  { canonical: 'Testing', aliases: ['testing', 'unit testing', 'integration testing', 'test automation', 'jest', 'mocha', 'cypress', 'playwright', 'testing library'], category: 'Quality' },
  { canonical: 'Accessibility', aliases: ['accessibility', 'a11y', 'wcag', 'aria', 'inclusive design'], category: 'Quality' },

  // Product Management
  { canonical: 'Product Strategy', aliases: ['product strategy', 'product vision', 'product direction'], category: 'Strategy' },
  { canonical: 'Agile', aliases: ['agile', 'scrum', 'kanban', 'sprint', 'sprints', 'agile methodology'], category: 'Methodology' },
  { canonical: 'Roadmapping', aliases: ['roadmap', 'roadmapping', 'road mapping', 'product roadmap'], category: 'Strategy' },
  { canonical: 'A/B Testing', aliases: ['a/b testing', 'ab testing', 'a b testing', 'split testing', 'experimentation'], category: 'Analytics' },
  { canonical: 'KPIs', aliases: ['kpi', 'kpis', 'key performance indicators', 'okrs', 'metrics'], category: 'Analytics' },
  { canonical: 'Stakeholder Management', aliases: ['stakeholder', 'stakeholder management', 'cross-functional'], category: 'Communication' },
  { canonical: 'Go-to-Market', aliases: ['go-to-market', 'gtm', 'go to market', 'product launch'], category: 'Strategy' },
];

// Build a lookup map for fast scanning
export const SKILL_LOOKUP: Map<string, SkillKeyword> = new Map();
for (const skill of SKILL_KEYWORDS) {
  for (const alias of skill.aliases) {
    SKILL_LOOKUP.set(alias.toLowerCase(), skill);
  }
}
