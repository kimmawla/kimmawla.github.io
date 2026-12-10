// Single source of truth for site content. Edit here; pages read from it.

export const profile = {
  name: 'Kim Mawla',
  title: 'Engineering Leader · Agentic Security, FinTech & B2B SaaS',
  tagline:
    '20+ years leading elite engineering orgs, scaling mission critical platforms and shipping breakthrough products in security, AI, FinTech, developer platform and enterprise SaaS. From builder to leader, from 0-to-1 buildout to Fortune 100 scale, from greenfield innovation to platformization.',
  location: 'San Jose, CA',
  email: 'kmawla@gmail.com', // swap for a public alias if you prefer
  links: {
    linkedin: 'https://www.linkedin.com/in/kim-mawla-098667',
    github: 'https://github.com/kimmawla',
    resume: '/KimMawla_Resume.pdf', // drop the PDF into /public
  },
};

export const impact = [
  {
    title: 'AI-native SDLC',
    body: 'Cut feature lead time to production by 50% globally through an AI-native delivery transformation, sustaining DORA elite engineering rigor across US, Canada, UK, Finland, and India.',
  },
  {
    title: 'Agentic AI Product',
    body: 'Built Signal AI — agentic AppSec product with multi-model inferencing, hybrid RAG, eval harness, and Context AI - a security knowledge graph running on petabyte data pipeline daily.',
  },
  {
    title: 'Unified Security Platform',
    body: 'Led engineering for $300M+ ARR security product line - unified six acquired and organic products into Polaris SaaS ASPM platform, enabled DevSec/AI SPM product pivot via code-to-cloud-to-agent security expansions.',
  },
  {
    title: 'Rapid Growth',
    body: 'Sustained 25%+ YoY ARR growth at Black Duck; grew ARR by 6x to ~$60M as CTO at InfoIMAGE; drove 0-40 engineering hyper growth in 12 months at Citrix.',
  },
  {
    title: 'Engineering Transformation',
    body: ' From R&D siloes across US/EU/Asia to autonomous cross-functional pods driving multi deployments/day while owning 99.99% SLO.',
  },
  {
    title: 'Hyper Scale',
    body: ' Serving half of Fortune 100 and million-developer ecosystem with petabyte data pipelines and billions of events processed daily.',
  },
];

export const experience = [
  { org: 'Black Duck Software (Synopsys spin-off)', role: 'Head of Engineering', years: '' },
   { org: 'Synopsys (Software Security BU)', role: 'Executive Director, R&D', years: '' },
  { org: 'Infoimage', role: 'CTO', years: '' },
  { org: 'Citrix', role: 'Senior Director, Cloud Platforms', years: '' },
  { org: 'PNC Financial Services', role: 'VP, Software Engineering', years: '' },
  { org: 'Riverton Software', role: 'Architect', years: '' },
  { org: 'Razorfish', role: 'Technical Lead, MTS', years: '' },
  { org: 'i-Cube', role: 'Senior SW Engineer', years: '' },
];

export const projects = [
  {
    slug: 'mcp-server',
    name: 'vuln-triage-mcp',
    summary: 'Agent-driven vulnerability triage — ranks CVEs by real exploit risk, not raw severity.',
    //summary: 'An MCP server that tells your AI agent which vulnerabilities to fix first, combining OSV.dev, EPSS, and CISA KEV into one explainable priority score.',
    status: 'Published · v0.1.0',
    links: {
      repo: 'https://github.com/kimmawla/vuln-triage-mcp',
      registry: 'https://registry.modelcontextprotocol.io/v0/servers?search=io.github.kimmawla%2Fvuln-triage-mcp',
      pypi: 'https://pypi.org/project/vuln-triage-mcp/',
    },
  },
    {
    slug: 'mcp-supply-audit',
    name: 'mcp-supply-audit',
    summary: 'Vets third-party MCP servers before agents get access to them.',
    //summary: 'An MCP server that audits other MCP servers as software artifacts: registry listings, packages, configs, and tool definitions. Static checks only.',
    status: 'Published · v0.1.1',
    links: {
      repo: 'https://github.com/kimmawla/mcp-supply-audit',
      registry: 'https://registry.modelcontextprotocol.io/v0/servers?search=io.github.kimmawla%2Fmcp-supply-audit',
      pypi: 'https://pypi.org/project/mcp-supply-audit/',
    },
  },
  {
    slug: 'mcp-toolcall-policy',
    name: 'mcp-toolcall-policy',
    summary: 'Decides whether an agent’s MCP tool call is allowed, denied, or needs human review.',
    status: 'Published · v0.1.0',
    links: {
      repo: 'https://github.com/kimmawla/mcp-toolcall-policy',
      registry: 'https://registry.modelcontextprotocol.io/v0/servers?search=io.github.kimmawla%2Fmcp-toolcall-policy-mcp',
      pypi: 'https://pypi.org/project/mcp-toolcall-policy/',
      pypiMcp: 'https://pypi.org/project/mcp-toolcall-policy-mcp/',
    },
  },
];

export const writing: { title: string; url: string; venue: string }[] = [
  // { title: 'Lessons from building an AI-native SDLC', url: 'https://...', venue: 'Substack' },
];
