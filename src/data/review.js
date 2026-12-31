// The one-minute review for recruiters. Every claim here also appears in
// portfolio.jsx, so keep the two in step.
export const review = {
  headline: 'Software Engineer, backend and AI',
  where: 'BizAcuity Solutions, Hyderabad, India',
  summary:
    'I build the backends of multi-tenant SaaS products, from tenant isolation and access control to background jobs and AI search over company documents. I have been at BizAcuity since July 2025, after a data engineering internship at Axis Bank.',

  // Shown only when filled in, for example 'Notice period: 30 days'.
  extras: [],

  facts: [
    ['Experience', '1+ year, plus an internship'],
    ['Degree', 'B.Tech, Mechanical, NIT Warangal'],
    ['Certified', 'AWS Solutions Architect – Associate'],
    ['Problem solving', '700+ LeetCode problems, peak rating 1658'],
  ],

  results: [
    ['60%', 'less effort to onboard a customer', 'BizAcuity'],
    ['70%', 'lower document retrieval latency', 'BizAcuity'],
    ['30%', 'less execution time for SQL workflows', 'Axis Bank'],
  ],

  roles: [
    {
      id: 'backend',
      name: 'Backend',
      fit: 'My main work, and the role I am looking for.',
      proof: [
        'Designed and built a multi-tenant SaaS platform with role-based access, Cognito login and tenant isolation.',
        'Tuned PostgreSQL schemas and indexes, which cut document retrieval latency by 70%.',
        'Built UnifyData, where queued jobs sync data from five kinds of source and report live progress.',
      ],
      stack: ['Python', 'FastAPI', 'Node.js', 'PostgreSQL', 'Redis', 'AWS', 'Docker', 'Kubernetes'],
      project: 'unifydata',
    },
    {
      id: 'ai',
      name: 'AI',
      fit: 'I put language models into products that companies use.',
      proof: [
        'Built document search for a multi-tenant HR assistant with RAG and Amazon Bedrock.',
        'Developed pipelines that process thousands of enterprise documents and index them automatically.',
        'Currently adding AI agents that use Bedrock Knowledge Bases.',
      ],
      stack: ['Amazon Bedrock', 'RAG', 'Vector databases', 'AI agents', 'Gemini', 'Python', 'FastAPI'],
      project: 'hr-assistant',
    },
    {
      id: 'data',
      name: 'Data',
      fit: 'I started here, and still build pipelines today.',
      proof: [
        'Built reusable ETL components at Axis Bank for validation, normalization and de-duplication.',
        'Optimized SQL workflows on large business datasets, cutting execution time by 30%.',
        'Designed UnifyData’s shared data model, with incremental sync, conflict tracking and field-level lineage.',
      ],
      stack: ['SQL', 'Python', 'PostgreSQL', 'ETL', 'Informatica', 'Redis', 'BullMQ'],
      project: 'unifydata',
    },
  ],
};
