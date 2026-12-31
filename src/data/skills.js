import { experienceTimeline, projects, techStack } from './portfolio';

// Short keycap labels for the names in techStack. `also` lists other spellings
// used in project and job tech lists, so "Used in" can be worked out from data.
const keys = {
  'HTML5 / CSS3': { label: 'HTML CSS' },
  JavaScript: { label: 'JS' },
  TailwindCSS: { label: 'Tailwind' },
  Node: { label: 'Node', also: ['Node.js', 'Express', 'Fastify'] },
  'REST APIs': { label: 'REST' },
  'JWT Auth (RBAC)': { label: 'JWT', also: ['JWT/RBAC', 'AWS Cognito'] },
  PostgreSQL: { label: 'Postgres' },
  'Vector Databases': { label: 'Vector DB' },
  'AWS (S3, RDS, Lambda, EC2, IAM)': { label: 'AWS', also: ['AWS S3', 'AWS Cognito', 'Amazon Bedrock', 'AWS Architecture'] },
  'AWS Solutions Architect – Associate': { label: 'AWS Cert', also: ['AWS Architecture'] },
  'GitHub Actions': { label: 'Actions' },
  'Amazon Bedrock': { label: 'Bedrock', also: ['Bedrock Agents'] },
  'Google Gemini': { label: 'Gemini', also: ['Gemini'] },
  'OpenAI APIs': { label: 'OpenAI' },
  'RAG / LLMs': { label: 'RAG', also: ['Agentic RAG'] },
};

const places = [
  ...projects.map((p) => ({ name: p.title, tech: p.techStack })),
  ...Object.values(experienceTimeline).map((e) => ({ name: `${e.role}, ${e.company}`, tech: e.tech })),
];

const seen = new Set();
export const skillRows = techStack.map(({ category, techs }) => ({
  category,
  keys: techs
    // Redis is listed under two categories; it gets one key, with the databases.
    .filter((name) => !(name === 'Redis' && category === 'Backend') && !seen.has(name) && seen.add(name))
    .map((name) => {
      const { label = name, also = [] } = keys[name] ?? {};
      const names = [name, ...also];
      return {
        name,
        label,
        category,
        usedIn: places.filter((p) => p.tech.some((t) => names.includes(t))).map((p) => p.name),
      };
    }),
}));

export const allSkills = skillRows.flatMap((row) => row.keys);
