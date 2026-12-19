import type { TechTerm } from '@/types/jobfit'

/**
 * Technologies the job-fit checker recognises in a job posting.
 *
 * This list is the checker's vocabulary, not my skills: my skills come from
 * `skillGroups`, project tags and experience tags, and are matched to these
 * terms by name. Unknown tags are simply ignored.
 *
 * To add a technology, add one entry. Use `matchExact` for names that are also
 * ordinary words ("Go", "React", "Express"), so "react quickly" isn't a match.
 */
export const techTerms: TechTerm[] = [
  // Languages
  { id: 'typescript', name: 'TypeScript', category: 'Languages', match: ['TypeScript'], matchExact: ['TS'] },
  { id: 'javascript', name: 'JavaScript', category: 'Languages', match: ['JavaScript', 'ES6', 'ECMAScript'], matchExact: ['JS'] },
  { id: 'python', name: 'Python', category: 'Languages', match: ['Python'] },
  { id: 'php', name: 'PHP', category: 'Languages', match: ['PHP'] },
  { id: 'sql', name: 'SQL', category: 'Languages', match: ['SQL'] },
  { id: 'java', name: 'Java', category: 'Languages', match: ['Java'] },
  { id: 'html', name: 'HTML', category: 'Languages', match: ['HTML', 'HTML5'] },
  { id: 'css', name: 'CSS', category: 'Languages', match: ['CSS', 'CSS3'] },
  { id: 'go', name: 'Go', category: 'Languages', match: ['Golang'], matchExact: ['Go'] },
  { id: 'rust', name: 'Rust', category: 'Languages', match: ['Rust'] },
  { id: 'csharp', name: 'C#', category: 'Languages', match: ['C#', 'CSharp'] },
  { id: 'cpp', name: 'C++', category: 'Languages', match: ['C++', 'CPP'] },
  { id: 'ruby', name: 'Ruby', category: 'Languages', match: ['Ruby'] },
  { id: 'kotlin', name: 'Kotlin', category: 'Languages', match: ['Kotlin'] },
  { id: 'swift', name: 'Swift', category: 'Languages', match: ['SwiftUI'], matchExact: ['Swift'] },
  { id: 'scala', name: 'Scala', category: 'Languages', match: ['Scala'] },
  { id: 'bash', name: 'Bash', category: 'Languages', match: ['Bash', 'shell scripting'] },

  // Frontend
  { id: 'react', name: 'React', category: 'Frontend', match: ['React.js', 'ReactJS'], matchExact: ['React'] },
  { id: 'nextjs', name: 'Next.js', category: 'Frontend', match: ['Next.js', 'NextJS'] },
  { id: 'vue', name: 'Vue', category: 'Frontend', match: ['Vue', 'Vue.js', 'VueJS', 'Nuxt'] },
  { id: 'angular', name: 'Angular', category: 'Frontend', match: ['Angular', 'AngularJS'] },
  { id: 'svelte', name: 'Svelte', category: 'Frontend', match: ['Svelte', 'SvelteKit'] },
  { id: 'redux', name: 'Redux', category: 'Frontend', match: ['Redux'] },
  { id: 'tanstack-query', name: 'TanStack Query', category: 'Frontend', match: ['TanStack Query', 'React Query'] },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'Frontend', match: ['Tailwind CSS', 'TailwindCSS', 'Tailwind'] },
  { id: 'bootstrap', name: 'Bootstrap', category: 'Frontend', match: ['Bootstrap'] },
  { id: 'sass', name: 'Sass', category: 'Frontend', match: ['Sass', 'SCSS'] },
  { id: 'jquery', name: 'jQuery', category: 'Frontend', match: ['jQuery'] },
  { id: 'material-ui', name: 'Material UI', category: 'Frontend', match: ['Material UI', 'Material-UI', 'MUI'] },
  { id: 'vite', name: 'Vite', category: 'Frontend', match: ['Vite'] },
  { id: 'webpack', name: 'Webpack', category: 'Frontend', match: ['Webpack'] },

  // Backend
  { id: 'nodejs', name: 'Node.js', category: 'Backend', match: ['Node.js', 'NodeJS'], matchExact: ['Node'] },
  { id: 'express', name: 'Express', category: 'Backend', match: ['Express.js', 'ExpressJS'], matchExact: ['Express'] },
  { id: 'nestjs', name: 'NestJS', category: 'Backend', match: ['NestJS', 'Nest.js'] },
  { id: 'fastapi', name: 'FastAPI', category: 'Backend', match: ['FastAPI'] },
  { id: 'django', name: 'Django', category: 'Backend', match: ['Django'] },
  { id: 'flask', name: 'Flask', category: 'Backend', match: ['Flask'] },
  { id: 'laravel', name: 'Laravel', category: 'Backend', match: ['Laravel'] },
  { id: 'spring', name: 'Spring Boot', category: 'Backend', match: ['Spring Boot', 'Spring Framework'] },
  { id: 'rails', name: 'Ruby on Rails', category: 'Backend', match: ['Ruby on Rails'], matchExact: ['Rails'] },
  { id: 'dotnet', name: '.NET', category: 'Backend', match: ['.NET', 'ASP.NET', 'dotnet'] },
  { id: 'rest', name: 'REST APIs', category: 'Backend', match: ['RESTful', 'REST API', 'REST APIs'], matchExact: ['REST'] },
  { id: 'graphql', name: 'GraphQL', category: 'Backend', match: ['GraphQL'] },
  { id: 'grpc', name: 'gRPC', category: 'Backend', match: ['gRPC'] },
  { id: 'jwt', name: 'JWT', category: 'Backend', match: ['JWT', 'JWT auth', 'JSON Web Token', 'JSON Web Tokens'] },
  { id: 'oauth', name: 'OAuth', category: 'Backend', match: ['OAuth', 'OAuth2', 'OpenID Connect'] },
  { id: 'websockets', name: 'WebSockets', category: 'Backend', match: ['WebSocket', 'WebSockets', 'Socket.IO', 'Flask-SocketIO'] },
  { id: 'microservices', name: 'Microservices', category: 'Backend', match: ['microservices', 'microservice'] },
  { id: 'kafka', name: 'Kafka', category: 'Backend', match: ['Kafka'] },
  { id: 'rabbitmq', name: 'RabbitMQ', category: 'Backend', match: ['RabbitMQ'] },

  // Databases
  { id: 'postgresql', name: 'PostgreSQL', category: 'Databases', match: ['PostgreSQL', 'Postgres'] },
  { id: 'mysql', name: 'MySQL', category: 'Databases', match: ['MySQL', 'MariaDB'] },
  { id: 'mongodb', name: 'MongoDB', category: 'Databases', match: ['MongoDB'], matchExact: ['Mongo'] },
  { id: 'sqlite', name: 'SQLite', category: 'Databases', match: ['SQLite'] },
  { id: 'redis', name: 'Redis', category: 'Databases', match: ['Redis'] },
  { id: 'sql-server', name: 'SQL Server', category: 'Databases', match: ['SQL Server', 'MSSQL'] },
  { id: 'oracle', name: 'Oracle', category: 'Databases', match: ['Oracle Database', 'PL/SQL'] },
  { id: 'dynamodb', name: 'DynamoDB', category: 'Databases', match: ['DynamoDB'] },
  { id: 'elasticsearch', name: 'Elasticsearch', category: 'Databases', match: ['Elasticsearch', 'OpenSearch'] },
  { id: 'firebase', name: 'Firebase', category: 'Databases', match: ['Firebase', 'Firestore'] },
  { id: 'supabase', name: 'Supabase', category: 'Databases', match: ['Supabase'] },
  { id: 'mongoose', name: 'Mongoose', category: 'Databases', match: ['Mongoose'] },
  { id: 'prisma', name: 'Prisma', category: 'Databases', match: ['Prisma'] },
  { id: 'typeorm', name: 'TypeORM', category: 'Databases', match: ['TypeORM'] },
  { id: 'sqlalchemy', name: 'SQLAlchemy', category: 'Databases', match: ['SQLAlchemy'] },
  { id: 'alembic', name: 'Alembic', category: 'Databases', match: ['Alembic'] },

  // Cloud & DevOps
  { id: 'docker', name: 'Docker', category: 'Cloud & DevOps', match: ['Docker', 'containerization', 'containerisation'] },
  { id: 'kubernetes', name: 'Kubernetes', category: 'Cloud & DevOps', match: ['Kubernetes', 'K8s'] },
  { id: 'aws', name: 'AWS', category: 'Cloud & DevOps', match: ['AWS', 'Amazon Web Services', 'EC2', 'AWS Lambda'] },
  { id: 'azure', name: 'Azure', category: 'Cloud & DevOps', match: ['Azure'] },
  { id: 'gcp', name: 'Google Cloud', category: 'Cloud & DevOps', match: ['GCP', 'Google Cloud'] },
  { id: 'terraform', name: 'Terraform', category: 'Cloud & DevOps', match: ['Terraform'] },
  { id: 'ci-cd', name: 'CI/CD', category: 'Cloud & DevOps', match: ['CI/CD', 'CI CD', 'continuous integration', 'continuous deployment'] },
  { id: 'github-actions', name: 'GitHub Actions', category: 'Cloud & DevOps', match: ['GitHub Actions'], implies: ['ci-cd'] },
  { id: 'jenkins', name: 'Jenkins', category: 'Cloud & DevOps', match: ['Jenkins'] },
  { id: 'linux', name: 'Linux', category: 'Cloud & DevOps', match: ['Linux', 'Ubuntu'] },
  { id: 'nginx', name: 'Nginx', category: 'Cloud & DevOps', match: ['Nginx'] },
  { id: 'vercel', name: 'Vercel', category: 'Cloud & DevOps', match: ['Vercel'] },
  { id: 'netlify', name: 'Netlify', category: 'Cloud & DevOps', match: ['Netlify'] },

  // Testing
  { id: 'jest', name: 'Jest', category: 'Testing', match: ['Jest'] },
  { id: 'vitest', name: 'Vitest', category: 'Testing', match: ['Vitest'] },
  { id: 'pytest', name: 'Pytest', category: 'Testing', match: ['pytest'] },
  { id: 'cypress', name: 'Cypress', category: 'Testing', match: ['Cypress'] },
  { id: 'playwright', name: 'Playwright', category: 'Testing', match: ['Playwright'] },
  { id: 'selenium', name: 'Selenium', category: 'Testing', match: ['Selenium'] },
  { id: 'junit', name: 'JUnit', category: 'Testing', match: ['JUnit'] },
  { id: 'fuzzing', name: 'Fuzz testing', category: 'Testing', match: ['fuzzing', 'fuzz testing', 'Grammar-based fuzzing'] },

  // AI & Data
  { id: 'openai', name: 'OpenAI API', category: 'AI & Data', match: ['OpenAI', 'OpenAI API', 'GPT-4', 'ChatGPT API'] },
  { id: 'gemini', name: 'Gemini API', category: 'AI & Data', match: ['Gemini API', 'Google Gemini'] },
  { id: 'claude-code', name: 'Claude Code', category: 'AI & Data', match: ['Claude Code'] },
  { id: 'langchain', name: 'LangChain', category: 'AI & Data', match: ['LangChain'] },
  { id: 'llm', name: 'LLMs', category: 'AI & Data', match: ['LLM', 'LLMs', 'large language model', 'large language models', 'generative AI', 'GenAI'] },
  { id: 'machine-learning', name: 'Machine learning', category: 'AI & Data', match: ['machine learning'], matchExact: ['ML'] },
  { id: 'scikit-learn', name: 'scikit-learn', category: 'AI & Data', match: ['scikit-learn', 'sklearn'], implies: ['machine-learning'] },
  { id: 'pytorch', name: 'PyTorch', category: 'AI & Data', match: ['PyTorch'], implies: ['machine-learning'] },
  { id: 'tensorflow', name: 'TensorFlow', category: 'AI & Data', match: ['TensorFlow', 'Keras'], implies: ['machine-learning'] },
  { id: 'pandas', name: 'Pandas', category: 'AI & Data', match: ['Pandas'] },
  { id: 'numpy', name: 'NumPy', category: 'AI & Data', match: ['NumPy'] },
  { id: 'matplotlib', name: 'Matplotlib', category: 'AI & Data', match: ['Matplotlib'] },
  { id: 'jupyter', name: 'Jupyter', category: 'AI & Data', match: ['Jupyter'] },

  // Mobile
  { id: 'android', name: 'Android', category: 'Mobile', match: ['Android'] },
  { id: 'ios', name: 'iOS', category: 'Mobile', match: ['iOS'] },
  { id: 'react-native', name: 'React Native', category: 'Mobile', match: ['React Native'] },
  { id: 'flutter', name: 'Flutter', category: 'Mobile', match: ['Flutter', 'Dart'] },

  // CMS & Tools
  { id: 'wordpress', name: 'WordPress', category: 'CMS & Tools', match: ['WordPress'] },
  { id: 'woocommerce', name: 'WooCommerce', category: 'CMS & Tools', match: ['WooCommerce'] },
  { id: 'elementor', name: 'Elementor', category: 'CMS & Tools', match: ['Elementor'] },
  { id: 'shopify', name: 'Shopify', category: 'CMS & Tools', match: ['Shopify'] },
  { id: 'git', name: 'Git', category: 'CMS & Tools', match: ['Git'] },
  { id: 'github', name: 'GitHub', category: 'CMS & Tools', match: ['GitHub'] },
  { id: 'jira', name: 'Jira', category: 'CMS & Tools', match: ['Jira'] },
  { id: 'figma', name: 'Figma', category: 'CMS & Tools', match: ['Figma'] },
  { id: 'postman', name: 'Postman', category: 'CMS & Tools', match: ['Postman'] },
  { id: 'cpanel', name: 'cPanel', category: 'CMS & Tools', match: ['cPanel'] },
]
