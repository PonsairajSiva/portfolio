// To add a live demo or repo to a project, fill in `links`
// (e.g. links: { live: 'https://…', repo: 'https://github.com/…' });
// the buttons only render when a URL is present.

export const profile = {
  name: 'Ponsairaj S',
  role: 'Full Stack Developer & DevOps Engineer',
  location: 'Chennai, Tamil Nadu',
  email: 'ponsairajsiva@gmail.com',
  github: 'https://github.com/PonsairajSiva',
  headline: 'I build the systems teams use to get work',
  headlineAccent: 'approved, tracked and done.',
  projectCount: '8+',
  intro:
    'I build full-stack tools for procurement, support and operations, from the first request through to reporting.',
};

export const navItems = [
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const about = {
  lead: 'From the database to the dashboard.',
  body: 'I build business applications across the frontend, backend and deployment. My work spans procurement, internal support, approvals and ERP.',
};

export const projects = [
  {
    id: 'p2p',
    name: 'P2P',
    subtitle: 'Procure-to-Pay supply chain',
    description:
      'End-to-end procurement workflow with dashboards, role-based approvals, and audit trails.',
    preview: ['Request', 'Approval', 'Purchase order'],
    stack: ['EJS', 'Express.js', 'MySQL'],
    links: {},
  },
  {
    id: 'cashflow',
    name: 'Cashflow',
    subtitle: 'Till reconciliation',
    description: 'Cashiers record the denominations received at each till and compare counted cash with recorded collections to identify sales and collection discrepancies.',
    preview: ['Till count', 'Sales', 'Collections'],
    stack: ['EJS', 'Express.js', 'MySQL'],
  },
  {
    id: 'price-markdown',
    name: 'PriceMarkdown',
    subtitle: 'Retail price adjustments',
    description: 'Manages M2M price movements for supplier price changes, festive offers, and other retail pricing updates.',
    preview: ['Price change', 'Supplier update', 'Festive offer'],
    stack: ['Next.js', 'MotherDuck (material masters)', 'MySQL (database)'],
  },
  {
    id: 'helpdesk',
    name: 'Helpdesk',
    subtitle: 'Internal ticketing tool',
    description:
      'Lightweight ticketing system with role-based access and full lifecycle tracking.',
    stack: ['EJS', 'Express.js', 'MySQL'],
    links: {},
  },
  {
    id: 'pr-tracking',
    name: 'PR Tracking System',
    subtitle: 'Purchase request approvals',
    description:
      'Tracks purchase requests through approvals with status updates and an audit trail.',
    stack: ['PHP', 'MySQL'],
    links: {},
  },
  {
    id: 'kodierp',
    name: 'KodiERP',
    subtitle: 'ERP tool',
    description:
      'Responsive Next.js frontend for core ERP modules with API integration.',
    stack: ['Next.js', 'PostgreSQL'],
    links: {},
  },
];

export const skills = [
  { group: 'Languages', items: ['Python', 'PHP', 'JavaScript'] },
  { group: 'Frontend', items: ['HTML', 'CSS', 'React.js', 'Next.js', 'Tailwind', 'Bootstrap'] },
  { group: 'Backend', items: ['Node.js', 'Express.js', 'PHP', 'Laravel', 'REST API'] },
  { group: 'Databases', items: ['MySQL', 'PostgreSQL'] },
  { group: 'Tools & practice', items: ['GitHub', 'GitHub Actions', 'Jira', 'Arduino', 'Agile'] },
];
