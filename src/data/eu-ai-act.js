/**
 * EU AI Act (Regulation 2024/1689) - Structured Reference Data
 *
 * Accurate as of February 2026.
 * Source: Official Journal of the European Union, L series, 12 July 2024.
 *
 * This module exports a structured object covering the key provisions of the
 * EU AI Act and a `toMarkdown(topic)` helper that renders human-readable
 * markdown summaries.
 *
 * No external dependencies.
 */

export const EU_AI_ACT = {
  meta: {
    title: "EU AI Act",
    officialName: "Regulation (EU) 2024/1689",
    shortName: "AI Act",
    publishedOJ: "2024-07-12",
    entryIntoForce: "2024-08-01",
    legislativeType: "Regulation",
    legislativeBasis: "Article 114 TFEU",
  },

  timeline: [
    {
      date: "2024-07-12",
      event: "Published in the Official Journal of the European Union",
    },
    {
      date: "2024-08-01",
      event: "Entered into force (20 days after OJ publication)",
    },
    {
      date: "2025-02-02",
      event: "Prohibited AI practices provisions become applicable (Article 5)",
    },
    {
      date: "2025-08-02",
      event:
        "GPAI model obligations (Chapter V) and governance provisions (Chapter VII) become applicable",
    },
    {
      date: "2026-08-02",
      event:
        "Most remaining provisions become fully applicable, including obligations for high-risk AI systems under Annex III",
    },
    {
      date: "2027-08-02",
      event:
        "Obligations for high-risk AI systems listed in Annex I (EU harmonisation legislation) become fully applicable",
    },
  ],

  riskClassification: {
    unacceptable: {
      label: "Unacceptable Risk (Prohibited)",
      description:
        "AI practices that pose a clear threat to safety, livelihoods, or fundamental rights. These are banned outright.",
      examples: [
        "Social scoring by public authorities for general purposes",
        "Real-time remote biometric identification in publicly accessible spaces for law enforcement (with narrow exceptions)",
        "Exploitation of vulnerabilities of specific groups (age, disability, social or economic situation)",
        "Subliminal, manipulative, or deceptive techniques causing significant harm",
        "Emotion recognition in the workplace and educational institutions (with narrow exceptions)",
        "Untargeted scraping of facial images from the internet or CCTV to build facial recognition databases",
        "Biometric categorisation to infer sensitive attributes (race, political opinions, sexual orientation, religious beliefs)",
      ],
      applicable: "2025-02-02",
    },
    high: {
      label: "High Risk",
      description:
        "AI systems that can significantly impact health, safety, or fundamental rights. Subject to strict requirements before market placement.",
      annexI:
        "AI systems used as safety components of products covered by EU harmonisation legislation listed in Annex I (e.g., machinery, toys, medical devices, aviation).",
      annexIII: [
        "Biometric identification and categorisation of natural persons",
        "Management and operation of critical infrastructure",
        "Education and vocational training (access, assessment)",
        "Employment, worker management, and access to self-employment",
        "Access to and enjoyment of essential private services and public services and benefits",
        "Law enforcement",
        "Migration, asylum, and border control management",
        "Administration of justice and democratic processes",
      ],
      obligations: [
        "Risk management system",
        "Data governance and data quality",
        "Technical documentation",
        "Record-keeping and logging",
        "Transparency and provision of information to deployers",
        "Human oversight measures",
        "Accuracy, robustness, and cybersecurity",
        "Conformity assessment before market placement",
        "EU Declaration of Conformity and CE marking",
        "Registration in the EU database",
      ],
      applicableAnnexIII: "2026-08-02",
      applicableAnnexI: "2027-08-02",
    },
    limited: {
      label: "Limited Risk",
      description:
        "AI systems with specific transparency obligations. Users must be informed they are interacting with AI.",
      transparencyObligations: [
        "AI systems interacting with natural persons must disclose they are AI (chatbots, etc.)",
        "Emotion recognition and biometric categorisation systems must inform persons exposed",
        "Deep fakes (AI-generated or manipulated content) must be labelled as artificially generated or manipulated",
        "AI-generated text published to inform the public on matters of public interest must be labelled as AI-generated (unless editorially reviewed by a human)",
      ],
    },
    minimal: {
      label: "Minimal Risk",
      description:
        "All other AI systems (e.g., AI-enabled video games, spam filters). No specific obligations under the Act, though voluntary codes of conduct are encouraged.",
    },
  },

  gpai: {
    title: "General-Purpose AI Models (Chapter V)",
    applicable: "2025-08-02",
    allModels: {
      label: "Obligations for all GPAI models",
      obligations: [
        "Draw up and keep up-to-date technical documentation of the model, including training and testing process and evaluation results",
        "Provide information and documentation to downstream AI system providers for compliance",
        "Establish a policy to comply with EU copyright law, in particular Article 4(3) of Directive (EU) 2019/790 (text and data mining opt-out)",
        "Publish a sufficiently detailed summary of training data content, following a template provided by the AI Office",
      ],
    },
    systemicRisk: {
      label: "Additional obligations for GPAI models with systemic risk",
      threshold:
        "Cumulative compute used for training exceeds 10^25 FLOPs, or designated by the Commission based on criteria in Annex XIII",
      additionalObligations: [
        "Perform model evaluations, including adversarial testing, to identify and mitigate systemic risks",
        "Assess and mitigate possible systemic risks at Union level",
        "Track, document, and report serious incidents to the AI Office and relevant national authorities without undue delay",
        "Ensure adequate cybersecurity protections for the model and its physical infrastructure",
      ],
    },
    codesOfPractice: {
      description:
        "The AI Office facilitates the drawing up of codes of practice to contribute to the proper application of GPAI obligations. The GPAI Code of Practice development process began with the first draft in May 2024, following an iterative multi-stakeholder process.",
      status: "Published and iteratively refined through multi-stakeholder consultation",
    },
  },

  penalties: {
    currency: "EUR",
    tiers: [
      {
        violation: "Prohibited AI practices (Article 5)",
        maxFine: 35_000_000,
        maxTurnoverPercent: 7,
        description: "Up to 35 million EUR or 7% of total worldwide annual turnover, whichever is higher",
      },
      {
        violation: "Other obligations under the Regulation",
        maxFine: 15_000_000,
        maxTurnoverPercent: 3,
        description: "Up to 15 million EUR or 3% of total worldwide annual turnover, whichever is higher",
      },
      {
        violation: "Supply of incorrect, incomplete, or misleading information to authorities",
        maxFine: 7_500_000,
        maxTurnoverPercent: 1.5,
        description: "Up to 7.5 million EUR or 1.5% of total worldwide annual turnover, whichever is higher",
      },
    ],
    smeProvision:
      "For SMEs and start-ups, the administrative fines are capped at the percentages of turnover or the fixed amounts, whichever is lower (rather than higher).",
  },

  governance: {
    euAIOffice: {
      name: "European AI Office",
      established: "2024-02",
      operational: true,
      head: "Lucilla Sioli",
      role: "Established within the European Commission. Oversees implementation and enforcement of GPAI model rules, promotes standards and testing frameworks, coordinates across Member States, and serves as the secretariat for the European AI Board.",
    },
    europeanAIBoard: {
      name: "European Artificial Intelligence Board",
      role: "Advisory body composed of representatives of Member States. Advises and assists the Commission and Member States on consistent and effective application of the Regulation. Facilitates cooperation between national competent authorities and the Commission.",
    },
    nationalCompetentAuthorities: {
      role: "Each Member State designates at least one national competent authority, including a market surveillance authority, for the purpose of supervising the application and implementation of the Regulation at the national level.",
    },
    scientificPanel: {
      name: "Scientific Panel of Independent Experts",
      role: "Supports enforcement activities by providing technical expertise, in particular for GPAI models with systemic risk. Can issue qualified alerts to the AI Office regarding systemic risks.",
    },
  },

  standardisation: {
    body: "CEN/CENELEC",
    description:
      "The Commission has issued standardisation requests to CEN and CENELEC (European standardisation organisations) to develop harmonised standards supporting the implementation of the AI Act. Compliance with these harmonised standards will provide a presumption of conformity with the corresponding requirements of the Regulation.",
    status:
      "Standards development ongoing. Draft standards are being developed through Joint Technical Committee CEN-CENELEC JTC 21 on Artificial Intelligence.",
  },

  fundamentalRights: {
    impactAssessment:
      "Deployers of high-risk AI systems that are bodies governed by public law, or private entities providing public services, and deployers of certain high-risk AI systems, must perform a fundamental rights impact assessment before putting the system into use.",
  },

  regulatorySandboxes: {
    description:
      "Member States shall ensure that at least one AI regulatory sandbox is established at national level and operational by August 2, 2026. Sandboxes provide a controlled environment to test innovative AI systems under regulatory supervision before market placement.",
  },
};

/**
 * Renders EU AI Act information to markdown.
 *
 * @param {string} [topic] - Optional topic filter. Supported values:
 *   "prohibited", "high-risk", "limited", "minimal", "gpai",
 *   "penalties", "timeline", "governance", "transparency",
 *   "standardisation", "sandboxes".
 *   If omitted or empty, returns the full summary.
 * @returns {string} Markdown-formatted text.
 */
export function toMarkdown(topic) {
  if (!topic || topic.trim() === "") {
    return renderFull();
  }

  const key = topic.trim().toLowerCase();

  const handlers = {
    prohibited: renderProhibited,
    "unacceptable": renderProhibited,
    "high-risk": renderHighRisk,
    "highrisk": renderHighRisk,
    "high_risk": renderHighRisk,
    limited: renderLimited,
    transparency: renderTransparency,
    minimal: renderMinimal,
    gpai: renderGPAI,
    "general-purpose": renderGPAI,
    penalties: renderPenalties,
    fines: renderPenalties,
    enforcement: renderPenalties,
    timeline: renderTimeline,
    governance: renderGovernance,
    standardisation: renderStandardisation,
    standardization: renderStandardisation,
    sandboxes: renderSandboxes,
    sandbox: renderSandboxes,
  };

  const handler = handlers[key];
  if (handler) {
    return handler();
  }

  return `No section found matching "${topic}". Available topics: prohibited, high-risk, limited, minimal, gpai, penalties, timeline, governance, transparency, standardisation, sandboxes.`;
}

// ---------------------------------------------------------------------------
// Internal render helpers
// ---------------------------------------------------------------------------

function renderFull() {
  const sections = [
    `# ${EU_AI_ACT.meta.title}`,
    "",
    `**${EU_AI_ACT.meta.officialName}** (${EU_AI_ACT.meta.shortName})`,
    "",
    `- Published in the Official Journal: ${EU_AI_ACT.meta.publishedOJ}`,
    `- Entered into force: ${EU_AI_ACT.meta.entryIntoForce}`,
    `- Legislative basis: ${EU_AI_ACT.meta.legislativeBasis}`,
    "",
    renderTimeline(),
    "",
    "---",
    "",
    renderProhibited(),
    "",
    "---",
    "",
    renderHighRisk(),
    "",
    "---",
    "",
    renderLimited(),
    "",
    "---",
    "",
    renderMinimal(),
    "",
    "---",
    "",
    renderGPAI(),
    "",
    "---",
    "",
    renderPenalties(),
    "",
    "---",
    "",
    renderGovernance(),
    "",
    "---",
    "",
    renderStandardisation(),
    "",
    "---",
    "",
    renderSandboxes(),
  ];

  return sections.join("\n");
}

function renderTimeline() {
  const lines = ["## Timeline", ""];
  for (const entry of EU_AI_ACT.timeline) {
    lines.push(`- **${entry.date}** - ${entry.event}`);
  }
  return lines.join("\n");
}

function renderProhibited() {
  const c = EU_AI_ACT.riskClassification.unacceptable;
  const lines = [
    `## ${c.label}`,
    "",
    c.description,
    "",
    `**Applicable from:** ${c.applicable}`,
    "",
    "Prohibited practices include:",
    "",
  ];
  for (const ex of c.examples) {
    lines.push(`- ${ex}`);
  }
  return lines.join("\n");
}

function renderHighRisk() {
  const c = EU_AI_ACT.riskClassification.high;
  const lines = [
    `## ${c.label}`,
    "",
    c.description,
    "",
    `### Annex I (EU harmonisation legislation)`,
    "",
    c.annexI,
    "",
    `**Applicable from:** ${c.applicableAnnexI}`,
    "",
    `### Annex III areas`,
    "",
  ];
  for (const area of c.annexIII) {
    lines.push(`- ${area}`);
  }
  lines.push("");
  lines.push(`**Applicable from:** ${c.applicableAnnexIII}`);
  lines.push("");
  lines.push("### Obligations for providers of high-risk AI systems");
  lines.push("");
  for (const ob of c.obligations) {
    lines.push(`1. ${ob}`);
  }
  lines.push("");
  lines.push(
    `**Fundamental rights impact assessment:** ${EU_AI_ACT.fundamentalRights.impactAssessment}`
  );
  return lines.join("\n");
}

function renderLimited() {
  const c = EU_AI_ACT.riskClassification.limited;
  const lines = [`## ${c.label}`, "", c.description, ""];
  for (const ob of c.transparencyObligations) {
    lines.push(`- ${ob}`);
  }
  return lines.join("\n");
}

function renderTransparency() {
  return renderLimited();
}

function renderMinimal() {
  const c = EU_AI_ACT.riskClassification.minimal;
  return [`## ${c.label}`, "", c.description].join("\n");
}

function renderGPAI() {
  const g = EU_AI_ACT.gpai;
  const lines = [
    `## ${g.title}`,
    "",
    `**Applicable from:** ${g.applicable}`,
    "",
    `### ${g.allModels.label}`,
    "",
  ];
  for (const ob of g.allModels.obligations) {
    lines.push(`- ${ob}`);
  }
  lines.push("");
  lines.push(`### ${g.systemicRisk.label}`);
  lines.push("");
  lines.push(`**Threshold:** ${g.systemicRisk.threshold}`);
  lines.push("");
  for (const ob of g.systemicRisk.additionalObligations) {
    lines.push(`- ${ob}`);
  }
  lines.push("");
  lines.push("### Codes of Practice");
  lines.push("");
  lines.push(g.codesOfPractice.description);
  lines.push("");
  lines.push(`**Status:** ${g.codesOfPractice.status}`);
  return lines.join("\n");
}

function renderPenalties() {
  const p = EU_AI_ACT.penalties;
  const lines = ["## Penalties and Fines", ""];
  for (const tier of p.tiers) {
    lines.push(`### ${tier.violation}`);
    lines.push("");
    lines.push(tier.description);
    lines.push("");
  }
  lines.push(`**SME provision:** ${p.smeProvision}`);
  return lines.join("\n");
}

function renderGovernance() {
  const g = EU_AI_ACT.governance;
  const lines = [
    "## Governance Structure",
    "",
    `### ${g.euAIOffice.name}`,
    "",
    `- Established: ${g.euAIOffice.established}`,
    `- Head: ${g.euAIOffice.head}`,
    `- Operational: ${g.euAIOffice.operational ? "Yes" : "No"}`,
    "",
    g.euAIOffice.role,
    "",
    `### ${g.europeanAIBoard.name}`,
    "",
    g.europeanAIBoard.role,
    "",
    "### National Competent Authorities",
    "",
    g.nationalCompetentAuthorities.role,
    "",
    `### ${g.scientificPanel.name}`,
    "",
    g.scientificPanel.role,
  ];
  return lines.join("\n");
}

function renderStandardisation() {
  const s = EU_AI_ACT.standardisation;
  const lines = [
    "## Standardisation",
    "",
    `**Body:** ${s.body}`,
    "",
    s.description,
    "",
    `**Status:** ${s.status}`,
  ];
  return lines.join("\n");
}

function renderSandboxes() {
  return [
    "## AI Regulatory Sandboxes",
    "",
    EU_AI_ACT.regulatorySandboxes.description,
  ].join("\n");
}
