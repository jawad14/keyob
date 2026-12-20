/* Security, Governance & AI Risk practice — /what-we-do/ai-security and
 * /what-we-do/ai-security/ai-security-assessment, plus the homepage band.
 * Ported from ai-security.html, ai-security-assessment.html and
 * ai-security-homepage-section.html. Regulatory facts verified 16 Dec 2026:
 * re-check before any reprint. */
import type {
  ErpCta,
  ErpFaqItem,
  ErpFinalCta,
  ErpHero,
  ErpSectionHead,
  ErpStep,
  ErpWhy,
} from '@/config/keyob-erp';

export type SecDefinition = { lead: string; rest: string; second: string };
export type SecTable = {
  columns: string[];
  rows: { label: string; cells: string[] }[];
};
export type SecConnect = {
  head: ErpSectionHead;
  items: ErpStep[];
  note: string;
  link: ErpCta;
};

export const SEC_PILLAR_PATH = '/what-we-do/ai-security';
export const SEC_ASSESSMENT_PATH = '/what-we-do/ai-security/ai-security-assessment';
const CONTACT = '/contact#contact';
const PATHWAY: ErpCta = {
  label: 'See the full pathway',
  href: '/what-we-do#pathway',
};

/* =====================================================================
   PILLAR — /what-we-do/ai-security
   ===================================================================== */

export const secHero: ErpHero = {
  crumbs: [
    { label: 'What we do', href: '/what-we-do' },
    { label: 'Security, Governance & AI Risk' },
  ],
  eyebrow: 'Stage 09 · Security, Governance & AI Risk',
  heading: {
    lead: 'AI made attackers faster. It also gave you',
    em: 'more to defend.',
  },
  intro: [
    'Attackers use AI to write flawless phishing, clone a voice from a public recording and find weaknesses at a speed no human team can match. At the same time, the AI tools, assistants and agents your business has adopted hold legitimate access to your data, which creates a second way for it to leave.',
    'KEYOB works on both. We assess where you are exposed, fix what matters first and put governance around the AI you already run. We build these systems for a living, which is why we know where they leak.',
  ],
  primaryCta: { label: 'Book an exposure check', href: CONTACT },
  secondaryCta: {
    label: 'What does an assessment cover?',
    href: SEC_ASSESSMENT_PATH,
  },
  caption: 'Two threat surfaces, one assessment',
};

export const secWhatHead: ErpSectionHead = {
  eyebrow: 'The short answer',
  heading: { lead: 'What AI security', em: 'actually means' },
};

export const secDefinition: SecDefinition = {
  lead: 'AI security is the work of protecting a business from two related risks: attacks that use AI to move faster and sound more convincing, and the exposure created by the AI tools, assistants and agents the business has adopted.',
  rest: 'It covers the traditional controls that stop an intruder getting in, and the newer ones that stop an approved AI system handing data to the wrong person.',
  second:
    'In practice it has three parts. Assess what is exposed and rank it by consequence. Harden the controls carrying the most risk, which is usually identity, email, backups and the permissions given to AI systems. Govern what happens next, so the next tool and the next agent are approved rather than discovered.',
};

export const secWhyHead: ErpSectionHead = {
  eyebrow: 'Why it matters',
  heading: {
    lead: 'Why this became',
    em: 'urgent',
    tail: 'rather than important',
  },
  sub: 'Security used to be a slow problem. An attacker had to research a target, write something plausible and wait. AI removed all three constraints, and most Australian businesses are still defending at the old speed.',
};

export const secWhy: ErpWhy[] = [
  {
    n: '01',
    title: 'The tell-tale signs are gone',
    body: 'Poor grammar, odd phrasing and a generic greeting were how staff spotted a fake email. AI writes fluent English, references your actual suppliers and matches the tone of the person it is pretending to be. Training that taught people to look for mistakes no longer protects them.',
  },
  {
    n: '02',
    title: 'Voice is no longer proof',
    body: 'A short sample of someone speaking in public is enough to clone their voice. Any approval process that rests on recognising a familiar voice on a call has become a weak control, and finance teams are the usual target.',
  },
  {
    n: '03',
    title: 'Reconnaissance is instant',
    body: 'Working out who reports to whom, which systems a business runs and who releases payments used to take an attacker weeks of patient work. It now takes minutes, which is exactly why smaller organisations have become worth targeting.',
  },
  {
    n: '04',
    title: 'Your own AI holds permissions',
    body: 'An assistant or agent connected to email, your CRM and your file storage can reach more data than most of your employees. If it can be talked into using that access, the permission model is the vulnerability, not the model itself.',
  },
  {
    n: '05',
    title: 'Staff adopted AI without asking',
    body: 'Client information, contracts and pricing are being pasted into consumer AI tools in businesses that have no policy covering it. Nobody is being careless on purpose. There is simply no rule, and no approved alternative that does the job.',
  },
  {
    n: '06',
    title: 'The obligations have arrived',
    body: 'Businesses turning over more than $3 million must report a ransomware payment within 72 hours. From 10 December 2026, privacy policies must disclose how personal information is used in automated decisions that significantly affect people. Security and AI governance are now compliance matters, not only good practice.',
  },
];

export const secSignsHead: ErpSectionHead = {
  eyebrow: 'How to tell',
  heading: {
    lead: 'Signs you are',
    em: 'more exposed',
    tail: 'than you think',
  },
  sub: 'None of these mean something has gone wrong. They mean nobody would know if it had.',
};

export const secSigns: string[] = [
  'Staff use AI tools of their own choosing and nobody has recorded which ones, or what is being pasted into them.',
  'You could not produce a list of every AI assistant, agent or AI feature currently connected to your business data.',
  'Multi-factor authentication is switched on for some accounts and not others, and nobody is certain which.',
  'An AI assistant can reach email, files or your CRM, and no one has reviewed what it is permitted to do with that access.',
  'A significant payment could be approved on the strength of a phone call and a follow-up email.',
  'Backups run, but nobody has restored from one in the past twelve months.',
  'Former staff or former contractors may still hold access, and there is no leavers process that checks.',
  'Your privacy policy says nothing about AI or automated decisions, and something in your stack makes decisions about customers.',
  'A supplier was breached and you do not know which of your data they held.',
  'If you were asked today to show how customer data moves through your systems, there is no document to point at.',
];

export const secDeliverablesHead: ErpSectionHead = {
  eyebrow: 'What you get',
  heading: { lead: 'What the work', em: 'actually produces' },
  sub: 'Security work that ends in a report nobody acts on is wasted money. Every engagement finishes with a ranked list, a named owner for each item and a fixed scope for the first round of fixes.',
};

export const secDeliverables: ErpWhy[] = [
  {
    n: '01',
    title: 'Systems and AI inventory',
    body: 'One record of every system, integration and AI tool touching your data, including the ones adopted without approval. Most businesses see their full stack written down for the first time at this point.',
  },
  {
    n: '02',
    title: 'Exposure assessment, ranked',
    body: 'What is open, what it would cost you and what to fix first, ranked by consequence rather than by how easy it is to tick off. Quick wins are listed separately from the items that need a project.',
  },
  {
    n: '03',
    title: 'Identity and access hardening',
    body: 'Multi-factor authentication applied consistently, admin rights cut back to the people who need them, and a joiners and leavers process so access actually stops when employment does.',
  },
  {
    n: '04',
    title: 'AI permission and agent review',
    body: 'What each assistant or agent can read, write and send, reduced to what the task requires. Where an agent acts on content from outside the business, we test what happens when that content carries hostile instructions.',
  },
  {
    n: '05',
    title: 'A policy people will follow',
    body: 'A short, plain AI use policy that names which tools are approved and what must never be pasted into one, paired with an approved tool that does the job so the rule is realistic.',
  },
  {
    n: '06',
    title: 'Governance and reporting',
    body: 'Who owns security decisions, what gets reviewed and how often, and a summary an owner or board can read. Mapped to the ACSC Essential Eight, and to ISO 42001 where AI assurance is being asked for.',
  },
];

export const secStepsHead: ErpSectionHead = {
  eyebrow: 'How we work',
  heading: { lead: 'How an engagement', em: 'runs' },
  sub: 'Short, fixed and in this order. We do not sell a monitoring subscription before anyone has looked at what you have.',
};

export const secSteps: ErpStep[] = [
  {
    k: 'Stage 01',
    title: 'Exposure check',
    body: 'Thirty minutes, no access to your systems and no tooling. We map where AI touches your business and name the exposures worth examining. You keep the written summary whether or not you take it further.',
  },
  {
    k: 'Stage 02',
    title: 'Assessment',
    body: 'Fixed scope, agreed in writing. We inventory the systems, review identity, email, backups and AI permissions, and test the controls carrying the most risk. SME and corporate scopes differ, and both are agreed in writing before anything starts.',
  },
  {
    k: 'Stage 03',
    title: 'Findings',
    body: 'A ranked list with the business consequence of each item in plain language, plus a one-page summary for whoever signs off. We present it rather than email it, because the ranking is the part that needs discussion.',
  },
  {
    k: 'Stage 04',
    title: 'Remediation',
    body: 'We close what we found, in priority order, against a scope agreed from the findings. Where a fix sits with another supplier, we write the instruction and verify the result.',
  },
  {
    k: 'Stage 05',
    title: 'Governance',
    body: 'Policy, an approval route for new tools, a review rhythm and reporting. This is the part that stops the same findings appearing again next year.',
  },
];

export const secCompareHead: ErpSectionHead = {
  eyebrow: 'Often confused',
  heading: { lead: 'AI security, cyber security and', em: 'AI governance' },
  sub: 'They overlap, and the overlap is where most businesses have a gap. Here is the ground each one covers.',
};

export const secCompareTable: SecTable = {
  columns: ['Cyber security', 'AI security', 'AI governance'],
  rows: [
    {
      label: 'What it protects',
      cells: [
        'Networks, devices, accounts and data from intrusion',
        'The same, plus the AI systems you run and the data they can reach',
        'The decisions AI makes about people, and your ability to account for them',
      ],
    },
    {
      label: 'The main threat',
      cells: [
        'An attacker getting in',
        'An attacker using AI to get in faster, and an approved AI system letting data out',
        'A decision you cannot explain, disclose or defend',
      ],
    },
    {
      label: 'Typical controls',
      cells: [
        'Patching, MFA, backups, filtering, monitoring',
        'All of those, plus agent permissions, prompt handling and an approved tool list',
        'Inventory, policy, human review, disclosure and an audit trail',
      ],
    },
    {
      label: 'Who usually asks for it',
      cells: [
        'IT, or the managed service provider',
        'Whoever adopted the AI, often operations or marketing',
        "The board, a regulator, or a corporate client's procurement team",
      ],
    },
    {
      label: 'Reference frame',
      cells: [
        'ACSC Essential Eight, ISO 27001',
        'Essential Eight plus AI-specific controls',
        'ISO 42001, Privacy Act obligations, the Voluntary AI Safety Standard',
      ],
    },
    {
      label: 'What KEYOB does here',
      cells: [
        'Assess, specify and coordinate with your IT provider',
        'Assess, harden and build. This is the part we own',
        'Set it up, document it and report on it',
      ],
    },
  ],
};

export const secConnect: SecConnect = {
  head: {
    eyebrow: 'How it connects',
    heading: {
      lead: 'Security is not really stage nine.',
      em: 'It runs alongside all eight.',
    },
  },
  items: [
    {
      k: 'Alongside stage 05',
      title: 'CRM and customer systems',
      body: 'Your CRM holds the data an attacker wants and the data a regulator asks about. Access rules, retention and export controls belong in the build, not in a project after it.',
    },
    {
      k: 'Alongside stage 06',
      title: 'ERP and operational systems',
      body: 'Finance and supply chain approvals are where cloned voices and false invoices land. An approval that requires more than one channel is an ERP design decision.',
    },
    {
      k: 'Alongside stage 07',
      title: 'AI workflows and automation',
      body: "Every agent we build gets a permission scope, a log and a defined blast radius before it goes near production. That is precisely why we can assess somebody else's.",
    },
    {
      k: 'Alongside stage 08',
      title: 'Business intelligence',
      body: 'Dashboards pull from everything, which makes them a quiet route to data nobody intended to share. Row-level access belongs in the build.',
    },
  ],
  note: 'Security is cheapest designed in and most expensive added after an incident. If KEYOB is already working with you on any of the eight stages, this work is part of it rather than an extra.',
  link: PATHWAY,
};

export const secAssessmentTeaser = {
  title: 'Want the detail on the assessment itself?',
  body: 'What we look at, what you receive, how the Essential and Assurance tiers differ and what usually happens next.',
  cta: {
    label: 'AI security assessment',
    href: SEC_ASSESSMENT_PATH,
  } satisfies ErpCta,
};

export const secFaqHead: ErpSectionHead = {
  eyebrow: 'Common questions',
  heading: { lead: 'Questions we are asked about', em: 'AI security' },
};

export const secFaq: ErpFaqItem[] = [
  {
    q: 'What is an AI security assessment?',
    a: 'A fixed-scope review of where your business is exposed, covering both the traditional controls an attacker would test and the AI systems you have adopted. It produces an inventory of every system and AI tool touching your data, a ranked list of exposures with the business consequence of each, and a scope for closing the ones that matter. It takes one to three weeks depending on size.',
  },
  {
    q: 'How much does AI security cost in Australia?',
    a: 'It depends on scope, and scope depends on how many systems and AI tools are in play. KEYOB works to two tiers: an Essential scope for businesses running a handful of core systems, and an Assurance scope for organisations that need documentation, third-party AI risk and board reporting. Scope and cost are agreed in writing before any work starts, so you know what you are committing to before anyone begins.',
  },
  {
    q: 'What is the difference between AI security and cyber security?',
    a: 'Cyber security protects networks, accounts and data from intrusion. AI security covers that ground plus two things cyber security was not built for: attacks that use AI to move faster and sound more convincing, and the exposure created by AI systems inside your business that already hold legitimate access to your data. The second is the part most providers have not caught up with.',
  },
  {
    q: 'Do small businesses really need this?',
    a: 'Smaller businesses have become worth targeting, because the research an attacker once did by hand is now automated. The practical difference is scope, not need. An SME engagement concentrates on identity, email, backups and staff AI use, which is where most incidents begin, and it is deliberately short.',
  },
  {
    q: 'What is prompt injection, and should we worry about it?',
    a: 'Prompt injection is when hostile instructions are hidden inside content an AI system reads, such as an email, a document or a web page, and the system treats those instructions as though they came from you. It matters when the AI can act rather than only answer. An assistant that can both read and send email is the case to think about, and the defence is limiting what it is allowed to do rather than trying to filter every input.',
  },
  {
    q: 'We already have an IT provider. Does this replace them?',
    a: 'No. We expect most clients to keep their existing IT or managed service provider. KEYOB assesses, ranks and specifies, and where a fix belongs with your provider we write the instruction and verify the result. The part we take on directly is the AI side, because that is what we build.',
  },
  {
    q: 'What are our legal obligations in Australia?',
    a: 'Two recent ones reach most businesses. Under the Cyber Security Act 2024, an organisation with annual turnover above $3 million must report a ransomware payment to the government within 72 hours, an obligation in force since 30 May 2025. From 10 December 2026, Australian Privacy Principles 1.7 and 1.8 require a privacy policy to disclose how personal information is used in automated decisions that could significantly affect someone. The Notifiable Data Breaches scheme applies more broadly, and sector rules such as SOCI and CPS 234 apply to some industries. We will tell you which of these touch you. We are not lawyers, so anything contested goes to yours.',
  },
  {
    q: 'Is KEYOB certified in security?',
    a: "We would rather publish what is accurate than what sounds reassuring. KEYOB's strength is the AI and systems side: we build the agents, integrations, CRM and ERP environments that this work assesses, which is why we can tell you where they leak. Where an engagement calls for formal penetration testing or a certified audit, we say so and bring in a specialist rather than stretching. Ask us what is handled in-house and what is partnered, and you will get a direct answer.",
  },
];

export const secCta: ErpFinalCta = {
  heading: { lead: 'Find out what you are', em: 'actually exposed to' },
  body: 'Start with an exposure check. Thirty minutes, no access to your systems, and you finish with a written summary of where AI touches your business and what is worth examining first. If a full assessment is the right next step we will scope it with you. If it is not, we will say so.',
  primary: { label: 'Start a conversation', href: CONTACT },
  secondary: PATHWAY,
};

/* =====================================================================
   ASSESSMENT — /what-we-do/ai-security/ai-security-assessment
   ===================================================================== */

export const secAsmHero: ErpHero = {
  crumbs: [
    { label: 'What we do', href: '/what-we-do' },
    { label: 'Security, Governance & AI Risk', href: SEC_PILLAR_PATH },
    { label: 'AI Security Assessment' },
  ],
  eyebrow: 'Security, Governance & AI Risk · Assessment',
  heading: { lead: 'You cannot protect what', em: 'nobody has mapped.' },
  intro: [
    'An AI security assessment is a fixed-scope review of where your business is exposed. It covers the controls an attacker would test and the AI systems inside your business that already hold legitimate access to your data.',
    'It ends with a ranked list, the business consequence of each item written in plain language, and an agreed scope for closing the ones that matter. One to three weeks, depending on how much is in play.',
  ],
  primaryCta: { label: 'Book an exposure check', href: CONTACT },
  secondaryCta: { label: 'What is in each tier?', href: '#tiers' },
  caption: 'Essential for SME, Assurance for corporate',
};

export const secAsmWhatHead: ErpSectionHead = {
  eyebrow: 'The short answer',
  heading: { lead: 'What an AI security assessment', em: 'covers' },
};

export const secAsmDefinition: SecDefinition = {
  lead: 'An AI security assessment is a fixed-scope review that identifies where a business is exposed to attack and where its own AI systems create risk, then ranks what to fix by consequence rather than by ease.',
  rest: 'It produces a systems inventory, a ranked findings list and a remediation scope, and it is delivered in one to three weeks.',
  second:
    'It is not penetration testing and it is not a compliance certificate. It is the step that tells you whether you need either of those, which one, and what to do in the meantime.',
};

export const secAsmWhyHead: ErpSectionHead = {
  eyebrow: 'Why it matters',
  heading: { lead: 'Why most businesses', em: 'start here' },
  sub: 'Almost every security conversation opens with somebody being quoted for a product. An assessment establishes whether that product solves your actual problem, and whether something cheaper solves more of it.',
};

export const secAsmWhy: ErpWhy[] = [
  {
    n: '01',
    title: 'Nobody holds the full list',
    body: 'The systems, integrations and AI tools touching your data are known by different people in different teams. The first value of an assessment is that the whole thing gets written down once, including what was adopted without approval.',
  },
  {
    n: '02',
    title: 'Ranking beats volume',
    body: 'Automated scanners produce hundreds of findings sorted by technical severity, which is not the same as business consequence. We rank by what an exposure would actually cost you, and that usually puts a handful of items at the top and the rest in a backlog.',
  },
  {
    n: '03',
    title: 'You find out what you do not need',
    body: 'An assessment sometimes concludes that the largest exposure is a process rather than a product. That is a cheaper conversation to have before a three-year contract than after one.',
  },
  {
    n: '04',
    title: 'A fix gets a defined scope',
    body: 'Open-ended security work is how budgets disappear. Findings turn into a remediation with a boundary around it, which is what most owners and boards are waiting for before they approve anything.',
  },
  {
    n: '05',
    title: 'It creates the record',
    body: 'If something happens later, the questions are what you knew and what you did about it. A dated assessment and a worked remediation plan is a materially better answer than an intention.',
  },
];

export const secAsmScopeHead: ErpSectionHead = {
  eyebrow: 'What is in scope',
  heading: { lead: 'What we', em: 'look at' },
  sub: 'The same ground in both tiers, at different depth. Corporate scopes add the documentation and third-party work that assurance and procurement ask for.',
};

export const secAsmScope: string[] = [
  'Identity: who holds accounts, who holds admin rights, whether multi-factor authentication is applied consistently, and what happens to access when somebody leaves.',
  'Email: how a convincing impersonation would be caught, and whether domain protections are configured or merely present.',
  'Backups: what is backed up, how often, where it sits, and the date of the last restore somebody actually performed.',
  'Staff AI use: which tools are in use, what is being put into them, and whether an approved alternative exists.',
  'AI agents and assistants: what each one can read, write and send, and what happens when it is handed hostile instructions by something it reads.',
  'Data flow: where customer and financial data lives, what moves it between systems, and who is able to export it.',
  'Approvals: whether a significant payment or a significant change can be authorised through a single channel.',
  'Suppliers and third-party AI: which vendors hold your data, which of their features are AI-driven, and what a breach at their end would mean for you.',
  'Exposure and patching: what is internet-facing, what is out of support, and what is quietly unmanaged.',
  'Documentation: whether your policy, privacy disclosures and reporting match what the business actually does.',
];

export const secAsmReceiveHead: ErpSectionHead = {
  eyebrow: 'What you get',
  heading: { lead: 'What you', em: 'receive' },
  sub: 'Four documents and a conversation. Every finding carries an owner and a sequence, and nothing is left as a generic recommendation.',
};

export const secAsmReceive: ErpWhy[] = [
  {
    n: '01',
    title: 'Systems and AI inventory',
    body: 'Every system, integration, assistant and agent touching your data, with what it can reach and who owns it. Often the first complete picture a business has had of its own stack.',
  },
  {
    n: '02',
    title: 'Ranked findings',
    body: 'Each exposure written in business terms, with the consequence if it were used, the effort to close it and a priority. Quick wins are separated from the items that need a project.',
  },
  {
    n: '03',
    title: 'Remediation scope',
    body: 'A defined scope for closing the priority items, agreed with you before anything starts, and split into what KEYOB does, what your IT provider does and what needs a decision from you.',
  },
  {
    n: '04',
    title: 'A summary for whoever signs off',
    body: "One page, no jargon, written for an owner, a board or a client's procurement team. In Assurance scopes this maps to the Essential Eight, and to ISO 42001 where AI assurance is being requested.",
  },
  {
    n: '05',
    title: 'A presentation, not an email',
    body: 'We walk through the findings with you. The ranking is the part that needs discussion, and a document left to be read alone tends to stay unread.',
  },
];

export const secAsmStepsHead: ErpSectionHead = {
  eyebrow: 'How we work',
  heading: { lead: 'How it', em: 'runs' },
  sub: 'Short by design. A long assessment delays the fixes, and the fixes are the point of it.',
};

export const secAsmSteps: ErpStep[] = [
  {
    k: 'Stage 01',
    title: 'Exposure check',
    body: 'Thirty minutes, no access to systems. We map where AI touches the business and name what is worth examining. You keep the written summary regardless of what you decide to do next.',
  },
  {
    k: 'Stage 02',
    title: 'Scope and tier',
    body: 'We agree the tier, the systems in scope and the fee in writing. Nothing starts before that is signed, and the scope does not move unless you ask it to.',
  },
  {
    k: 'Stage 03',
    title: 'Review',
    body: 'Conversations with the people who actually use the systems, read-only access where it is needed, and configuration review. Most of the time cost sits here, and we work around your week rather than through it.',
  },
  {
    k: 'Stage 04',
    title: 'Findings and ranking',
    body: 'We write it up, rank it by consequence and present it. Anything urgent is raised with you on the day we find it rather than held back for the report.',
  },
  {
    k: 'Stage 05',
    title: 'Decision',
    body: 'You choose what to close, who closes it and in what order. If you decide to do nothing for now, you still own the inventory and the findings, and both stay useful.',
  },
];

export const secAsmTiersHead: ErpSectionHead = {
  eyebrow: 'Choosing a tier',
  heading: { lead: 'Which tier', em: 'fits' },
  sub: 'The difference is depth and documentation rather than quality. Most businesses under roughly fifty staff are served by Essential.',
};

export const secAsmTiers: SecTable = {
  columns: ['Essential', 'Assurance'],
  rows: [
    {
      label: 'Built for',
      cells: [
        'Small and medium businesses running a handful of core systems',
        'Corporate and large organisations, and any business being assessed by a client or a regulator',
      ],
    },
    {
      label: 'Core review',
      cells: [
        'Identity, email, backups, staff AI use, AI agent permissions',
        'All of Essential, at greater depth',
      ],
    },
    {
      label: 'Data flow mapping',
      cells: ['High level', 'Documented, system by system'],
    },
    {
      label: 'Third-party and vendor AI risk',
      cells: ['Noted where it is obvious', 'Reviewed and documented'],
    },
    {
      label: 'Framework mapping',
      cells: [
        'Essential Eight, indicative',
        'Essential Eight with a maturity rating, plus ISO 42001 alignment where AI assurance is requested',
      ],
    },
    {
      label: 'Reporting',
      cells: [
        'Ranked findings and a one-page summary',
        'Findings, executive summary and a board-ready pack',
      ],
    },
    {
      label: 'Typical duration',
      cells: ['About one week', 'Two to three weeks'],
    },
    {
      label: 'Usually triggered by',
      cells: [
        'An owner wanting to know where the business stands',
        'A client, an insurer or a regulator asking for evidence',
      ],
    },
  ],
};

export const secAsmNext: SecConnect = {
  head: {
    eyebrow: 'After the assessment',
    heading: { lead: 'What usually', em: 'happens next' },
  },
  items: [
    {
      k: 'Most common',
      title: 'Priority remediation',
      body: 'The top three to five findings get closed under a fixed scope. For most SMEs that means identity, email and backup work, and it takes days rather than months.',
    },
    {
      k: 'Often',
      title: 'An AI use policy and an approved tool',
      body: 'Staff are using AI either way. The fix is a short policy paired with a tool that is approved for client data, so the rule is one people can actually follow.',
    },
    {
      k: 'For Assurance scopes',
      title: 'A governance framework',
      body: 'Inventory, an approval route for new AI tools, a review rhythm and reporting, set up so the next assessment starts from a record rather than from scratch.',
    },
    {
      k: 'Sometimes',
      title: 'Nothing, for now',
      body: 'If the findings are minor, we say so. We would rather you came back in a year than bought something you did not need.',
    },
  ],
  note: 'This work connects to everything else KEYOB builds, which is why it reads as stage nine but runs alongside all eight.',
  link: { label: 'Back to AI security', href: SEC_PILLAR_PATH },
};

export const secAsmFaqHead: ErpSectionHead = {
  eyebrow: 'Common questions',
  heading: { lead: 'Questions about', em: 'the assessment' },
};

export const secAsmFaq: ErpFaqItem[] = [
  {
    q: 'How long does an AI security assessment take?',
    a: 'About a week for an Essential scope and two to three weeks for an Assurance scope. The variable is how many systems are in play and how quickly we can speak to the people who use them. Anything urgent is raised on the day we find it rather than held for the final report.',
  },
  {
    q: 'What access do you need?',
    a: 'Less than most people expect. The exposure check needs none at all. The assessment itself runs mostly on conversations and read-only configuration review. Where we need more we ask for it specifically and say why, and you can decline any item, which we then record as unreviewed.',
  },
  {
    q: 'Is this penetration testing?',
    a: 'No. Penetration testing attempts to break in, and it is usually worth doing once the obvious gaps are closed. An assessment tells you whether you are at that point yet. Where a test is the right next step we say so and bring in a specialist rather than stretching our own scope.',
  },
  {
    q: 'Will it disrupt the business?',
    a: 'No system changes are made during an assessment. The cost to you is time from the people who run the systems, usually a few hours in total, booked around your week.',
  },
  {
    q: 'What if you find something serious?',
    a: 'You hear about it the same day, by phone, with a recommended immediate action. We do not hold findings back to make a report look thorough.',
  },
  {
    q: 'Do we have to use KEYOB for the fixes?',
    a: 'No. The inventory and the findings are yours, written so that another provider can act on them. Most businesses prefer us to handle the AI side and leave infrastructure work with their existing IT provider, and that split works well.',
  },
  {
    q: 'How is the assessment priced?',
    a: 'By scope rather than by the hour, which is why the exposure check comes first. Once we know how many systems and AI tools are in play we agree the scope and the cost with you in writing, and nothing starts until that is signed. If the scope changes later it is because you asked for it to.',
  },
];

export const secAsmCta: ErpFinalCta = {
  heading: { lead: 'Start with', em: 'thirty minutes' },
  body: 'The exposure check needs no access to your systems and ends with a written summary of where AI touches your business and what is worth examining first. If a full assessment is the right next step we will scope it with you. If it is not, we will tell you that instead.',
  primary: { label: 'Start a conversation', href: CONTACT },
  secondary: PATHWAY,
};

/* =====================================================================
   HOMEPAGE BAND
   ===================================================================== */

export const secHome = {
  eyebrow: 'Security, governance & AI risk',
  heading: {
    lead: 'Attackers moved to AI first.',
    em: 'Most defences',
    tail: 'have not caught up.',
  },
  lead: 'AI writes phishing that reads perfectly, clones a voice from a public recording and finds weaknesses faster than any team can patch them. At the same time, the AI tools and agents your business already runs hold legitimate access to your data. KEYOB assesses both, closes what matters first, and puts governance around the AI you have.',
  threats: ['Fake emails', 'Cloned voice', 'Fast exploits'],
  inside: ['Agent access', 'Data in prompts', 'Shadow AI'],
  outcome: 'Assessed · Hardened · Governed',
  stripCaption: 'Two threat surfaces · one assessment · one ranked list of fixes',
  tracks: [
    {
      k: 'Small & medium business',
      title: 'Find out if you are exposed, and fix the three things that matter.',
      body: 'Short, scoped up front, and focused on where incidents actually begin. No monitoring subscription before anyone has looked at what you have.',
      points: [
        'Identity, email, backups and who still holds access',
        'Which AI tools your staff use, and what is being pasted in',
        'A ranked list and an agreed scope to close the top items',
      ],
    },
    {
      k: 'Corporate & large business',
      title: 'Prove the AI you run is inventoried, scoped and governed.',
      body: 'For organisations whose clients, insurers or regulators have started asking. Documented, mapped to recognised frameworks, and written for a board.',
      points: [
        'AI inventory, data flow mapping and third-party AI risk',
        'Agent permissions and blast radius reviewed system by system',
        'Essential Eight maturity and ISO 42001 alignment, board reporting',
      ],
    },
  ],
  rules: [
    {
      k: 'In force since 30 May 2025',
      body: 'Businesses turning over more than $3 million must report a ransomware payment to the government within 72 hours.',
    },
    {
      k: 'In force since 10 December 2026',
      body: 'Privacy policies must disclose how personal information is used in automated decisions that significantly affect people.',
    },
  ],
  primary: {
    label: 'Explore AI security',
    href: SEC_PILLAR_PATH,
  } satisfies ErpCta,
  secondary: {
    label: 'Book an exposure check',
    href: SEC_ASSESSMENT_PATH,
  } satisfies ErpCta,
};
