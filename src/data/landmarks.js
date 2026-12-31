// Pop-ups for things on the globe. Only things that say something about my work
// get one; the rest is scenery. The zone says which part of the page they belong
// to; the 3D models are in three/stage/models.js.
export const landmarks = {
  // Home hill
  me: { zone: 'hill', title: 'Bindu Satya Amarnadh', text: ['That’s me. I’m a software engineer at BizAcuity in Hyderabad, building multi-tenant SaaS platforms, data integrations and AI products on AWS.'], link: ['#about', 'More about me'] },
  nit: { zone: 'hill', title: 'NIT Warangal', text: ['I earned my Bachelor of Technology in Mechanical Engineering here, then moved from machines to software.'], link: ['#certifications', 'See my certifications'] },
  workshop: { zone: 'hill', title: 'What I’m building now', text: ['UnifyData, a universal integration platform, and Nova, a multi-tenant AI SaaS platform.'], link: ['#projects', 'See my projects'] },
  meadow: { zone: 'hill', title: 'How I built this site', text: ['React, Three.js and React Three Fiber. Every model you see is made in code and drawn live in your browser, with no downloaded 3D files.'] },

  // About
  tenants: { zone: 'zone-about', title: 'Multi-tenant SaaS', text: ['One platform, many companies, each with its own walled-off data. I built the tenant isolation, role-based access and Cognito login, which cut customer onboarding effort by 60%.'], link: ['#experience', 'See my experience'] },

  // Skills and systems
  database: { zone: 'zone-skills', title: 'PostgreSQL', text: ['The database I use most. Better schemas and indexes cut document retrieval latency by 70%, and in my HR assistant each customer gets a separate schema.'], link: ['#experience', 'See my experience'] },
  rack: { zone: 'zone-systems', title: 'Running on AWS', text: ['My multi-tenant HR assistant runs on AWS in Kubernetes. I’m an AWS Certified Solutions Architect – Associate.'], link: ['#projects', 'See the HR assistant'] },

  // Experience
  gateway: { zone: 'zone-experience', title: 'Axis Bank, Mumbai', text: ['Data Engineer Intern, May to July 2024. I built reusable ETL components and cut the execution time of SQL workflows by 30%.'] },
  charminar: { zone: 'zone-experience', title: 'BizAcuity, Hyderabad', text: ['Software Engineer since July 2025. I designed and built a multi-tenant SaaS platform and the pipelines that process thousands of enterprise documents.'] },
  lab: { zone: 'zone-experience', title: 'What I’m working on now', text: ['AI agents that use Amazon Bedrock Knowledge Bases, and queues that process large sets of documents.'] },

  // Numbers, prizes and certificates
  peak: { zone: 'zone-stats', title: '700+ problems solved', text: ['Over 700 LeetCode problems, with a peak rating of 1658.'], link: ['https://leetcode.com/u/BinduSatya', 'Open my LeetCode'] },
  trophy: { zone: 'zone-summit', title: 'Hackathon runner-up', text: ['Runner-up at the BizAcuity Hackathon in December 2025, with ZeroTouch, a system that reads receipts and handles reimbursement claims.'], link: ['#projects', 'See ZeroTouch'] },
  flag: { zone: 'zone-summit', title: 'AWS certified', text: ['I passed the AWS Certified Solutions Architect – Associate exam.'] },
};
