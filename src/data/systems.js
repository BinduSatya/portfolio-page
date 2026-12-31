// "System design up close": each one opens a pop-up with its steps in order.
export const systems = [
  {
    id: 'multitenant',
    title: 'Multi-tenant SaaS',
    desc: 'Each request is routed to its own tenant schema.',
    steps: [
      ['Request', 'Arrives with a JWT'],
      ['Middleware', 'Reads the tenant from the token'],
      ['Session', 'Switches to that tenant’s schema'],
      ['PostgreSQL', 'Returns only that tenant’s rows'],
    ],
    insight:
      'The tenant is read from the authorization token. Middleware then points the database session at that tenant’s PostgreSQL schema, so each customer works only with its own data.',
  },
  {
    id: 'pipeline',
    title: 'Document ingestion',
    desc: 'Uploads are queued and processed in the background.',
    steps: [
      ['S3', 'Document is uploaded'],
      ['SQS', 'Upload event joins the queue'],
      ['Worker', 'Runs OCR in the background'],
      ['Knowledge base', 'Extracted text is indexed'],
    ],
    insight:
      'Documents are stored in S3. Each upload publishes an event to SQS, and background workers run Tesseract OCR without tying up the main server.',
  },
  {
    id: 'novarag',
    title: 'RAG search',
    desc: 'Answers come from a company’s own documents.',
    steps: [
      ['Question', 'Sent by a signed-in user'],
      ['FastAPI', 'Checks who may see what'],
      ['pgvector', 'Finds the closest chunks'],
      ['Bedrock', 'Writes an answer from them'],
    ],
    insight:
      'Policies are split into chunks and embedded with pgvector. When an authorized user asks a question, the closest chunks are passed to a Bedrock model as context.',
  },
  {
    id: 'auth',
    title: 'Authentication',
    desc: 'Cognito tokens and role-based access.',
    steps: [
      ['Login', 'User enters credentials'],
      ['Cognito', 'Issues a signed JWT'],
      ['FastAPI', 'Validates the token'],
      ['RBAC', 'Allows what the role permits'],
    ],
    insight:
      'A login issues a JWT that carries the user’s groups. Middleware checks it on every endpoint against role-based access rules (RBAC).',
  },
];
