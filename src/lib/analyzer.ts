import { SKILL_LOOKUP } from '@/data/skillDatabase';
import type { TargetRole, SkillRequirement } from '@/data/roles';

export interface ExtractedSkill {
  name: string;
  category: string;
}

export interface GapAnalysisResult {
  matchingSkills: SkillRequirement[];
  missingSkills: SkillRequirement[];
  userSkills: ExtractedSkill[];
  matchPercentage: number;
  recommendations: Recommendation[];
}

export interface Recommendation {
  skill: string;
  priority: 'high' | 'medium' | 'low';
  reason: string;
  resources: { title: string; type: string; url: string }[];
  estimatedTime: string;
}

// Extract skills from raw resume text by scanning for known keywords
export function extractSkillsFromText(text: string): ExtractedSkill[] {
  const lowerText = ' ' + text.toLowerCase() + ' ';
  const found = new Map<string, ExtractedSkill>();

  for (const [alias, skill] of SKILL_LOOKUP) {
    // Use word boundary-ish check to avoid partial matches
    const pattern = new RegExp(`\\b${alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    if (pattern.test(lowerText)) {
      if (!found.has(skill.canonical)) {
        found.set(skill.canonical, { name: skill.canonical, category: skill.category });
      }
    }
  }

  return Array.from(found.values());
}

// Match user skills against a target role's required skills
export function analyzeGap(
  userSkills: ExtractedSkill[],
  targetRole: TargetRole
): GapAnalysisResult {
  const userSkillNames = new Set(userSkills.map((s) => s.name.toLowerCase()));

  const matchingSkills: SkillRequirement[] = [];
  const missingSkills: SkillRequirement[] = [];

  for (const req of targetRole.skills) {
    if (userSkillNames.has(req.name.toLowerCase())) {
      matchingSkills.push(req);
    } else {
      missingSkills.push(req);
    }
  }

  // Weighted match percentage
  const weights: Record<string, number> = { critical: 3, important: 2, 'nice-to-have': 1 };
  const totalWeight = targetRole.skills.reduce((sum, s) => sum + weights[s.importance], 0);
  const matchedWeight = matchingSkills.reduce((sum, s) => sum + weights[s.importance], 0);
  const matchPercentage = totalWeight > 0 ? Math.round((matchedWeight / totalWeight) * 100) : 0;

  // Generate recommendations for missing skills
  const recommendations = generateRecommendations(missingSkills);

  return {
    matchingSkills,
    missingSkills,
    userSkills,
    matchPercentage,
    recommendations,
  };
}

function generateRecommendations(missingSkills: SkillRequirement[]): Recommendation[] {
  const resourceMap: Record<string, { title: string; type: string; url: string }[]> = {
    HTML: [
      { title: 'MDN Web Docs: HTML', type: 'Documentation', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML' },
      { title: 'freeCodeCamp: Responsive Web Design', type: 'Course', url: 'https://www.freecodecamp.org/learn/responsive-web-design/' },
    ],
    CSS: [
      { title: 'MDN Web Docs: CSS', type: 'Documentation', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS' },
      { title: 'CSS Tricks', type: 'Resource', url: 'https://css-tricks.com/' },
    ],
    JavaScript: [
      { title: 'MDN Web Docs: JavaScript', type: 'Documentation', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
      { title: 'JavaScript.info', type: 'Tutorial', url: 'https://javascript.info/' },
      { title: 'freeCodeCamp: JavaScript Algorithms', type: 'Course', url: 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/' },
    ],
    TypeScript: [
      { title: 'TypeScript Handbook', type: 'Documentation', url: 'https://www.typescriptlang.org/docs/handbook/intro.html' },
      { title: 'Total TypeScript', type: 'Course', url: 'https://www.totaltypescript.com/' },
    ],
    React: [
      { title: 'React Official Docs', type: 'Documentation', url: 'https://react.dev/' },
      { title: 'Epic React by Kent C. Dodds', type: 'Course', url: 'https://epicreact.dev/' },
    ],
    'Tailwind CSS': [
      { title: 'Tailwind CSS Documentation', type: 'Documentation', url: 'https://tailwindcss.com/docs' },
    ],
    Git: [
      { title: 'Pro Git Book', type: 'Book', url: 'https://git-scm.com/book' },
      { title: 'GitHub Learn Git', type: 'Interactive', url: 'https://learngitbranching.js.org/' },
    ],
    'REST APIs': [
      { title: 'REST API Tutorial', type: 'Tutorial', url: 'https://restfulapi.net/' },
      { title: 'MDN: HTTP Overview', type: 'Documentation', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview' },
    ],
    Accessibility: [
      { title: 'Web Accessibility (WAI)', type: 'Guide', url: 'https://www.w3.org/WAI/' },
      { title: 'A11y Project', type: 'Resource', url: 'https://www.a11yproject.com/' },
    ],
    Testing: [
      { title: 'Jest Documentation', type: 'Documentation', url: 'https://jestjs.io/docs/getting-started' },
      { title: 'Testing Library', type: 'Documentation', url: 'https://testing-library.com/' },
    ],
    'Node.js': [
      { title: 'Node.js Official Docs', type: 'Documentation', url: 'https://nodejs.org/docs/latest/api/' },
      { title: 'The Odin Project: Node.js', type: 'Course', url: 'https://www.theodinproject.com/paths/full-stack-javascript' },
    ],
    Python: [
      { title: 'Python Official Tutorial', type: 'Tutorial', url: 'https://docs.python.org/3/tutorial/' },
      { title: 'Real Python', type: 'Course', url: 'https://realpython.com/' },
    ],
    SQL: [
      { title: 'PostgreSQL Tutorial', type: 'Tutorial', url: 'https://www.postgresqltutorial.com/' },
      { title: 'SQLBolt', type: 'Interactive', url: 'https://sqlbolt.com/' },
    ],
    PostgreSQL: [
      { title: 'PostgreSQL Documentation', type: 'Documentation', url: 'https://www.postgresql.org/docs/' },
    ],
    Docker: [
      { title: 'Docker Official Docs', type: 'Documentation', url: 'https://docs.docker.com/' },
      { title: 'Docker Get Started', type: 'Guide', url: 'https://www.docker.com/get-started' },
    ],
    Kubernetes: [
      { title: 'Kubernetes Documentation', type: 'Documentation', url: 'https://kubernetes.io/docs/' },
      { title: 'Kubernetes Academy', type: 'Course', url: 'https://kube.academy/' },
    ],
    'CI/CD': [
      { title: 'GitHub Actions Docs', type: 'Documentation', url: 'https://docs.github.com/en/actions' },
    ],
    AWS: [
      { title: 'AWS Training', type: 'Course', url: 'https://aws.amazon.com/training/' },
      { title: 'AWS Getting Started', type: 'Guide', url: 'https://aws.amazon.com/getting-started/' },
    ],
    Terraform: [
      { title: 'Terraform Learn', type: 'Tutorial', url: 'https://learn.hashicorp.com/terraform' },
    ],
    Authentication: [
      { title: 'Auth0 Docs', type: 'Documentation', url: 'https://auth0.com/docs' },
      { title: 'OWASP Authentication Cheat Sheet', type: 'Guide', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html' },
    ],
    Redis: [
      { title: 'Redis Documentation', type: 'Documentation', url: 'https://redis.io/docs/' },
    ],
    GraphQL: [
      { title: 'GraphQL Official Docs', type: 'Documentation', url: 'https://graphql.org/learn/' },
    ],
    'Machine Learning': [
      { title: 'Google ML Course', type: 'Course', url: 'https://developers.google.com/machine-learning/crash-course' },
      { title: 'Scikit-learn Tutorials', type: 'Tutorial', url: 'https://scikit-learn.org/stable/tutorial/index.html' },
    ],
    Pandas: [
      { title: 'Pandas Official Tutorial', type: 'Tutorial', url: 'https://pandas.pydata.org/docs/getting_started/intro_tutorials/' },
    ],
    NumPy: [
      { title: 'NumPy Quickstart', type: 'Tutorial', url: 'https://numpy.org/doc/stable/user/quickstart.html' },
    ],
    'Scikit-learn': [
      { title: 'Scikit-learn Documentation', type: 'Documentation', url: 'https://scikit-learn.org/stable/' },
    ],
    TensorFlow: [
      { title: 'TensorFlow Tutorials', type: 'Tutorial', url: 'https://www.tensorflow.org/tutorials' },
    ],
    PyTorch: [
      { title: 'PyTorch Tutorials', type: 'Tutorial', url: 'https://pytorch.org/tutorials/' },
    ],
    Statistics: [
      { title: 'Khan Academy: Statistics', type: 'Course', url: 'https://www.khanacademy.org/math/statistics-probability' },
    ],
    'Data Visualization': [
      { title: 'Data Visualization Catalogue', type: 'Resource', url: 'https://datavizcatalogue.com/' },
    ],
    Tableau: [
      { title: 'Tableau Training', type: 'Course', url: 'https://www.tableau.com/learn/training' },
    ],
    'React Native': [
      { title: 'React Native Docs', type: 'Documentation', url: 'https://reactnative.dev/docs/getting-started' },
    ],
    Swift: [
      { title: 'Swift Documentation', type: 'Documentation', url: 'https://www.swift.org/documentation/' },
    ],
    Kotlin: [
      { title: 'Kotlin Documentation', type: 'Documentation', url: 'https://kotlinlang.org/docs/home.html' },
    ],
    Figma: [
      { title: 'Figma Learn', type: 'Tutorial', url: 'https://help.figma.com/hc/en-us/categories/360002051613' },
    ],
    'User Research': [
      { title: 'NN/g User Research', type: 'Guide', url: 'https://www.nngroup.com/articles/user-research/' },
    ],
    Wireframing: [
      { title: 'Balsamiq Wireframing Guide', type: 'Guide', url: 'https://balsamiq.com/learn/articles/what-are-wireframes/' },
    ],
    Prototyping: [
      { title: 'Prototyping Principles', type: 'Guide', url: 'https://www.nngroup.com/articles/prototyping-principles/' },
    ],
    'Usability Testing': [
      { title: 'Usability.gov: Testing', type: 'Guide', url: 'https://www.usability.gov/how-to-and-tools/methods/usability-testing.html' },
    ],
    'Information Architecture': [
      { title: 'NN/g Information Architecture', type: 'Guide', url: 'https://www.nngroup.com/articles/information-architecture-101/' },
    ],
    'Product Strategy': [
      { title: 'Reforge: Product Strategy', type: 'Course', url: 'https://www.reforge.com/' },
    ],
    Agile: [
      { title: 'Agile Manifesto', type: 'Resource', url: 'https://agilemanifesto.org/' },
      { title: 'Scrum Guide', type: 'Guide', url: 'https://scrumguides.org/scrum-guide.html' },
    ],
    Roadmapping: [
      { title: 'ProductPlan: Roadmap Guide', type: 'Guide', url: 'https://www.productplan.com/learn/what-is-a-product-roadmap/' },
    ],
    'A/B Testing': [
      { title: 'Optimizely: A/B Testing Guide', type: 'Guide', url: 'https://www.optimizely.com/optimization-glossary/ab-testing/' },
    ],
    KPIs: [
      { title: 'KPI.org', type: 'Resource', url: 'https://kpi.org/' },
    ],
    'Stakeholder Management': [
      { title: 'MindTools: Stakeholder Management', type: 'Guide', url: 'https://www.mindtools.com/pages/article/newPPM_07.htm' },
    ],
    'Go-to-Market': [
      { title: 'Product Marketing Alliance: GTM', type: 'Guide', url: 'https://www.productmarketingalliance.com/' },
    ],
    'Data Analysis': [
      { title: 'Google Data Analytics Course', type: 'Course', url: 'https://www.coursera.org/professional-certificates/google-data-analytics' },
    ],
    Linux: [
      { title: 'Linux Journey', type: 'Course', url: 'https://linuxjourney.com/' },
    ],
    Bash: [
      { title: 'Bash Guide for Beginners', type: 'Guide', url: 'https://tldp.org/LDP/Bash-Beginners-Guide/html/' },
    ],
    Monitoring: [
      { title: 'Prometheus Monitoring', type: 'Documentation', url: 'https://prometheus.io/docs/introduction/overview/' },
    ],
    Prometheus: [
      { title: 'Prometheus Documentation', type: 'Documentation', url: 'https://prometheus.io/docs/' },
    ],
    Ansible: [
      { title: 'Ansible Documentation', type: 'Documentation', url: 'https://docs.ansible.com/' },
    ],
    'Interaction Design': [
      { title: 'Interaction Design Foundation', type: 'Course', url: 'https://www.interaction-design.org/' },
    ],
    'Visual Design': [
      { title: 'Design School: Visual Design', type: 'Guide', url: 'https://www.nngroup.com/articles/visual-design/' },
    ],
    'Design Systems': [
      { title: 'Design Systems Repo', type: 'Resource', url: 'https://designsystemsrepo.com/' },
    ],
    'Mobile UI Design': [
      { title: 'Apple HIG', type: 'Guide', url: 'https://developer.apple.com/design/human-interface-guidelines/' },
    ],
    Animations: [
      { title: 'Framer Motion Docs', type: 'Documentation', url: 'https://www.framer.com/motion/' },
    ],
    Firebase: [
      { title: 'Firebase Documentation', type: 'Documentation', url: 'https://firebase.google.com/docs' },
    ],
    Redux: [
      { title: 'Redux Documentation', type: 'Documentation', url: 'https://redux.js.org/introduction/getting-started' },
    ],
    Webpack: [
      { title: 'Webpack Documentation', type: 'Documentation', url: 'https://webpack.js.org/guides/' },
    ],
    'Microservices': [
      { title: 'Microservices.io', type: 'Resource', url: 'https://microservices.io/' },
    ],
    Jira: [
      { title: 'Jira Documentation', type: 'Documentation', url: 'https://support.atlassian.com/jira-software-cloud/resources/' },
    ],
    'Power BI': [
      { title: 'Microsoft Power BI Learning', type: 'Course', url: 'https://learn.microsoft.com/en-us/power-bi/' },
    ],
    NLP: [
      { title: 'Hugging Face NLP Course', type: 'Course', url: 'https://huggingface.co/learn/nlp-course' },
    ],
    R: [
      { title: 'R for Data Science', type: 'Book', url: 'https://r4ds.had.co.nz/' },
    ],
  };

  const timeEstimates: Record<string, string> = {
    critical: '4-8 weeks',
    important: '2-4 weeks',
    'nice-to-have': '1-2 weeks',
  };

  const priorityMap: Record<string, 'high' | 'medium' | 'low'> = {
    critical: 'high',
    important: 'medium',
    'nice-to-have': 'low',
  };

  return missingSkills.map((skill) => ({
    skill: skill.name,
    priority: priorityMap[skill.importance],
    reason: `${skill.name} is ${skill.importance} for this role. ${skill.description}.`,
    resources: resourceMap[skill.name] || [
      { title: `${skill.name} - Google Search`, type: 'Search', url: `https://www.google.com/search?q=learn+${encodeURIComponent(skill.name)}` },
    ],
    estimatedTime: timeEstimates[skill.importance],
  }));
}
