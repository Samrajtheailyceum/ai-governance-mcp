/**
 * Global AI Governance Frameworks
 * Structured reference data — accurate as of February 2026
 *
 * Covers multilateral instruments, international standards, and regional
 * regulatory approaches to artificial intelligence.
 */

export const GLOBAL_FRAMEWORKS = {
  // ─── 1. OECD AI Principles ───────────────────────────────────────
  oecd: {
    name: "OECD AI Principles",
    adopted: "2019-05-22",
    updated: "2024-05-03",
    adherentCountries: 46,
    type: "Recommendation (soft law)",
    url: "https://oecd.ai/en/ai-principles",
    summary:
      "The first intergovernmental standard on AI. Originally adopted by " +
      "OECD members in May 2019 and updated in May 2024 to reflect advances " +
      "in generative and general-purpose AI. Endorsed by G20 leaders in June 2019.",
    principles: [
      "Inclusive growth, sustainable development and well-being",
      "Human-centred values and fairness",
      "Transparency and explainability",
      "Robustness, security and safety",
      "Accountability",
    ],
    keyUpdates2024: [
      "Expanded scope to cover generative AI and foundation models",
      "Strengthened language on information integrity and misinformation",
      "New emphasis on environmental sustainability of AI systems",
      "Updated accountability provisions for AI value chains",
    ],
    governance: "OECD AI Policy Observatory monitors implementation across adherent countries",
  },

  // ─── 2. G7 Hiroshima AI Process ──────────────────────────────────
  g7: {
    name: "G7 Hiroshima AI Process",
    adopted: "2023-10-30",
    type: "Voluntary code of conduct + guiding principles",
    url: "https://www.mofa.go.jp/ecm/ec/page5e_000076.html",
    summary:
      "Launched under Japan's G7 presidency, the Hiroshima AI Process " +
      "established 11 guiding principles and a voluntary code of conduct " +
      "for organisations developing advanced AI systems, including " +
      "foundation models and generative AI.",
    guidingPrinciples: [
      "Take appropriate measures to identify, evaluate, and mitigate risks across the AI lifecycle",
      "Identify and mitigate vulnerabilities and misuse after deployment, including placement on the market",
      "Report advanced AI systems' capabilities, limitations, and domains of appropriate/inappropriate use",
      "Invest in and promote responsible information sharing and incident reporting",
      "Develop, implement, and disclose AI governance and risk management policies",
      "Invest in and implement robust security controls",
      "Develop and deploy reliable content authentication and provenance mechanisms",
      "Prioritise research to mitigate societal, safety, and security risks",
      "Prioritise the development of advanced AI systems to address the world's greatest challenges",
      "Advance the development and adoption of international technical standards",
      "Implement appropriate data input measures and protections for personal data and intellectual property",
    ],
    followUp: {
      apulia: {
        name: "G7 Apulia Leaders' Communique",
        date: "2024-06-14",
        summary:
          "Under Italy's G7 presidency, leaders committed to operationalising " +
          "the Hiroshima AI Process, encouraging alignment with OECD principles, " +
          "and promoting interoperability of governance frameworks.",
        url: "https://www.g7italy.it/wp-content/uploads/Apulia-G7-Leaders-Communique.pdf",
      },
    },
  },

  // ─── 3. UN Global Digital Compact ────────────────────────────────
  un: {
    name: "UN Global Digital Compact",
    adopted: "2024-09-22",
    type: "Intergovernmental agreement",
    url: "https://www.un.org/global-digital-compact",
    summary:
      "Adopted at the UN Summit of the Future in September 2024. The Compact " +
      "is an annex to the Pact for the Future and represents the most ambitious " +
      "multilateral commitment on digital governance to date. It calls for an " +
      "international AI governance body and establishes objectives for safe, " +
      "secure, and trustworthy AI.",
    keyCommitments: [
      "Establish an International Scientific Panel on AI (modelled on IPCC)",
      "Launch a Global Dialogue on AI Governance",
      "Ensure AI development aligns with international human rights law",
      "Promote equitable access to AI for developing countries",
      "Address risks from frontier AI models through international cooperation",
      "Support capacity-building for AI governance in Global South nations",
    ],
    context:
      "Follows the UN Secretary-General's Roadmap for Digital Cooperation (2020) " +
      "and the High-Level Advisory Body on AI interim report (Dec 2023).",
  },

  // ─── 4. UNESCO Recommendation on the Ethics of AI ────────────────
  unesco: {
    name: "UNESCO Recommendation on the Ethics of Artificial Intelligence",
    adopted: "2021-11-23",
    memberStates: 193,
    type: "Normative instrument (recommendation)",
    url: "https://unesdoc.unesco.org/ark:/48223/pf0000381137",
    summary:
      "The first global normative instrument on AI ethics, adopted by all " +
      "193 UNESCO member states. Provides a comprehensive ethical framework " +
      "addressing bias, environmental impact, gender equality, and cultural " +
      "diversity in AI systems.",
    policyAreas: [
      "Proportionality and do no harm",
      "Safety and security",
      "Right to privacy and data protection",
      "Multi-stakeholder and adaptive governance",
      "Responsibility and accountability",
      "Transparency and explainability",
      "Human oversight and determination",
      "Sustainability (environmental impact of AI)",
      "Awareness and literacy",
      "Fairness and non-discrimination",
    ],
    crossCuttingThemes: [
      "Gender equality in AI design and deployment",
      "Environmental sustainability of AI infrastructure",
      "Bias in training data and algorithmic decision-making",
      "Cultural diversity and linguistic inclusion",
      "Protection of children and vulnerable populations",
    ],
    implementation:
      "UNESCO launched its Readiness Assessment Methodology (RAM) to help " +
      "countries assess their preparedness to implement the Recommendation. " +
      "Over 50 countries have begun the assessment process as of early 2026.",
  },

  // ─── 5. AI Safety Summits (Bletchley / Seoul / Paris) ────────────
  bletchley: {
    name: "AI Safety Summit Process",
    type: "Multilateral declarations",
    url: "https://www.gov.uk/government/publications/ai-safety-summit-2023-the-bletchley-declaration",
    summits: [
      {
        name: "Bletchley Declaration",
        date: "2023-11-01",
        location: "Bletchley Park, UK",
        signatories: 28,
        summary:
          "The first major multilateral statement on frontier AI safety. " +
          "28 countries (including US, UK, EU members, and China) acknowledged " +
          "risks from frontier AI and committed to international cooperation " +
          "on AI safety research and governance.",
        keyPoints: [
          "Acknowledged potential for serious harm from frontier AI",
          "Committed to international cooperation on safety research",
          "Agreed on need for AI safety testing before deployment",
          "Recognised role of AI Safety Institutes",
        ],
        url: "https://www.gov.uk/government/publications/ai-safety-summit-2023-the-bletchley-declaration",
      },
      {
        name: "Seoul Declaration",
        date: "2024-05-21",
        location: "Seoul, South Korea",
        signatories: 27,
        summary:
          "Built on the Bletchley Declaration with more concrete commitments. " +
          "16 leading AI companies signed the Frontier AI Safety Commitments, " +
          "pledging safety evaluations and red lines for deployment.",
        keyPoints: [
          "Frontier AI Safety Commitments signed by 16 companies",
          "International network of AI Safety Institutes established",
          "Focus on interoperability of safety evaluation methodologies",
          "Emphasis on open-source AI safety research",
        ],
        url: "https://www.gov.uk/government/publications/seoul-declaration-for-safe-innovative-and-inclusive-ai",
      },
      {
        name: "Paris AI Action Summit",
        date: "2025-02-10",
        location: "Paris, France",
        summary:
          "The third AI Safety Summit, hosted by France. Broadened the agenda " +
          "beyond safety to include AI for public interest, innovation, and " +
          "governance. Produced commitments on open science, AI for climate, " +
          "and inclusive governance structures.",
        keyPoints: [
          "Statement on inclusive and sustainable AI development",
          "Commitments on AI for climate and environmental action",
          "Strengthened international AI Safety Institute cooperation",
          "Discussion of governance frameworks for general-purpose AI",
        ],
        url: "https://www.elysee.fr/en/sommet-pour-l-action-sur-l-ia",
      },
    ],
  },

  // ─── 6. ISO/IEC Standards ────────────────────────────────────────
  iso: {
    name: "ISO/IEC AI Standards",
    type: "International technical standards",
    url: "https://www.iso.org/committee/6794475.html",
    summary:
      "ISO/IEC JTC 1/SC 42 develops international standards for artificial " +
      "intelligence. These voluntary standards provide technical specifications " +
      "for AI management systems, risk management, bias assessment, and more.",
    standards: [
      {
        id: "ISO/IEC 42001:2023",
        title: "Artificial Intelligence Management System (AIMS)",
        published: "2023-12-18",
        summary:
          "Specifies requirements for establishing, implementing, maintaining, " +
          "and continually improving an AI management system. Provides a " +
          "certifiable framework analogous to ISO 27001 for information security.",
        url: "https://www.iso.org/standard/81230.html",
      },
      {
        id: "ISO/IEC 23894:2023",
        title: "Guidance on AI Risk Management",
        published: "2023-02-06",
        summary:
          "Provides guidance on how organisations that develop, produce, deploy, " +
          "or use AI systems can manage risk specifically related to AI. Aligns " +
          "with ISO 31000 general risk management principles.",
        url: "https://www.iso.org/standard/77304.html",
      },
      {
        id: "ISO/IEC TR 24027:2021",
        title: "Bias in AI Systems and AI-Aided Decision Making",
        published: "2021-11-19",
        summary:
          "Technical report addressing bias in AI systems. Covers sources of " +
          "bias in data and algorithms, measurement of bias, and approaches to " +
          "mitigating bias throughout the AI lifecycle.",
        url: "https://www.iso.org/standard/77607.html",
      },
    ],
    relatedStandards: [
      "ISO/IEC 22989:2022 — AI Concepts and Terminology",
      "ISO/IEC 23053:2022 — Framework for AI Systems Using Machine Learning",
      "ISO/IEC 38507:2022 — Governance Implications of AI",
      "ISO/IEC 5338:2023 — AI System Life Cycle Processes",
      "ISO/IEC 42005 — AI System Impact Assessment (under development)",
    ],
  },

  // ─── 7. Council of Europe Framework Convention ───────────────────
  councilOfEurope: {
    name: "Council of Europe Framework Convention on AI, Human Rights, Democracy and the Rule of Law",
    adopted: "2024-09-05",
    type: "Legally binding international treaty",
    url: "https://www.coe.int/en/web/artificial-intelligence/the-framework-convention-on-artificial-intelligence",
    summary:
      "The first legally binding international treaty on artificial intelligence. " +
      "Adopted by the Council of Europe Committee of Ministers in May 2024 and " +
      "opened for signature on 5 September 2024 at the Vilnius Conference of " +
      "Ministers of Justice. Open to non-Council of Europe states (US, Canada, " +
      "Japan, Australia, and others participated in negotiations).",
    keyProvisions: [
      "Protection of human rights, democracy, and rule of law in AI context",
      "Risk and impact assessment requirements for AI systems",
      "Transparency and oversight obligations",
      "Accountability and responsibility for AI system outcomes",
      "Non-discrimination and equality provisions",
      "Privacy and data protection requirements",
      "Remedies and procedural safeguards for those affected by AI",
      "Safe innovation and proportionate governance",
    ],
    scope:
      "Applies to AI systems used by or on behalf of public authorities, and to " +
      "private actors in a manner consistent with the treaty's obligations. " +
      "States may choose how to extend obligations to the private sector.",
    status:
      "Open for signature since September 2024. Requires ratification by " +
      "signatory states. Enters into force after 5 ratifications (including " +
      "at least 3 Council of Europe member states).",
    signatories:
      "As of early 2026, signed by the EU, US, UK, and several Council of " +
      "Europe member states. Ratification processes are underway in multiple countries.",
  },

  // ─── 8. Regional Frameworks ──────────────────────────────────────
  regional: {
    name: "Regional AI Regulatory Frameworks",
    type: "Comparative overview",
    lastUpdated: "2026-02-01",
    frameworks: [
      {
        region: "EU",
        instrument: "AI Act (Regulation 2024/1689)",
        status: "In force (1 Aug 2024, phased application through Aug 2027)",
        approach: "Risk-based, horizontal regulation",
        summary:
          "Comprehensive risk-based classification system. Prohibits certain " +
          "AI practices, imposes strict requirements on high-risk systems, and " +
          "establishes transparency obligations for general-purpose AI models. " +
          "Overseen by the EU AI Office.",
        url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689",
      },
      {
        region: "China",
        instrument: "Multiple sector-specific regulations",
        status: "In force",
        approach: "Technology-specific, sector-based regulation",
        summary:
          "China has adopted multiple targeted regulations: Interim Measures for " +
          "Generative AI Services (Jul 2023), Algorithm Recommendation Regulations " +
          "(Mar 2022), and Deep Synthesis (Deepfake) Regulations (Jan 2023). " +
          "Enforced by the Cyberspace Administration of China (CAC). Requires " +
          "security assessments, real-name registration, and content moderation.",
        regulations: [
          { name: "Interim Measures for Generative AI Services", inForce: "2023-08-15" },
          { name: "Algorithm Recommendation Management Regulations", inForce: "2022-03-01" },
          { name: "Deep Synthesis (Deepfake) Regulations", inForce: "2023-01-10" },
        ],
      },
      {
        region: "UK",
        instrument: "Pro-innovation approach to AI regulation",
        status: "Active (framework white paper, no primary legislation)",
        approach: "Sector-based, principles-led, pro-innovation",
        summary:
          "The UK relies on existing sector regulators (FCA, Ofcom, ICO, CMA, " +
          "etc.) to apply five cross-cutting principles to AI: safety, " +
          "transparency, fairness, accountability, and contestability. No " +
          "single AI-specific law. The AI Safety Institute conducts evaluations " +
          "of frontier models.",
        url: "https://www.gov.uk/government/publications/ai-regulation-a-pro-innovation-approach",
      },
      {
        region: "Canada",
        instrument: "AIDA (Artificial Intelligence and Data Act)",
        status: "Died on the order paper (Bill C-27 fell with Parliament dissolution, Jan 2025)",
        approach: "Proposed horizontal regulation (not enacted)",
        summary:
          "AIDA was Part 3 of Bill C-27 (Digital Charter Implementation Act). " +
          "It would have established requirements for high-impact AI systems, " +
          "including risk assessments, transparency, and harm mitigation. The " +
          "bill died when Parliament was prorogued in January 2025. As of " +
          "February 2026, no replacement legislation has been introduced.",
      },
      {
        region: "Brazil",
        instrument: "AI Bill (PL 2338/2023)",
        status: "Progressing through Congress",
        approach: "Risk-based, rights-oriented",
        summary:
          "PL 2338/2023 proposes a risk-based framework inspired by the EU AI " +
          "Act but adapted for the Brazilian context. Includes provisions for " +
          "algorithmic impact assessments, transparency requirements, and an " +
          "AI governance authority. Passed the Senate; under consideration " +
          "in the Chamber of Deputies.",
      },
      {
        region: "Singapore",
        instrument: "AI Verify + IMDA Model AI Governance Framework",
        status: "Active (voluntary frameworks)",
        approach: "Industry-led, voluntary governance",
        summary:
          "Singapore's approach combines the IMDA Model AI Governance Framework " +
          "(2nd edition, 2020) with AI Verify, an AI governance testing " +
          "framework and toolkit launched in 2023. AI Verify Foundation " +
          "promotes international interoperability of AI testing standards. " +
          "No binding AI-specific legislation.",
        url: "https://aiverifyfoundation.sg/",
      },
      {
        region: "Japan",
        instrument: "AI Guidelines for Business (2024)",
        status: "Active (voluntary guidelines)",
        approach: "Soft law, industry guidance, agile governance",
        summary:
          "Japan released comprehensive AI Guidelines for Business in April " +
          "2024, consolidating previous Social Principles of Human-Centric AI " +
          "(2019). Emphasises innovation-friendly governance, human oversight, " +
          "and alignment with OECD principles. No binding AI-specific law.",
        url: "https://www.meti.go.jp/english/policy/economy/ai-guidelines/index.html",
      },
      {
        region: "South Korea",
        instrument: "AI Basic Act",
        status: "Passed (Jan 2025)",
        approach: "Comprehensive framework legislation",
        summary:
          "South Korea's National Assembly passed the AI Basic Act in January " +
          "2025, making it one of the first Asian countries with comprehensive " +
          "AI legislation. Establishes an AI Committee under the Prime Minister, " +
          "classifies high-impact AI, and mandates impact assessments. Includes " +
          "provisions for AI safety and promoting AI industry development.",
      },
    ],
  },

  // ─── toMarkdown(topic) ───────────────────────────────────────────
  /**
   * Generate a Markdown summary for a given topic.
   *
   * @param {string} topic — one of: "oecd", "g7", "un", "unesco",
   *   "bletchley", "iso", "council of europe", "regional", or omit for all.
   * @returns {string} Markdown-formatted text
   */
  toMarkdown(topic) {
    const t = (topic || "").toLowerCase().trim();

    const sections = {
      oecd: () => formatOECD(this.oecd),
      g7: () => formatG7(this.g7),
      un: () => formatUN(this.un),
      unesco: () => formatUNESCO(this.unesco),
      bletchley: () => formatBletchley(this.bletchley),
      iso: () => formatISO(this.iso),
      "council of europe": () => formatCouncilOfEurope(this.councilOfEurope),
      regional: () => formatRegional(this.regional),
    };

    if (t && sections[t]) {
      return sections[t]();
    }

    // No topic or unrecognised topic — return all sections
    return [
      "# Global AI Governance Frameworks\n",
      "*Reference data accurate as of February 2026*\n",
      ...Object.values(sections).map((fn) => fn()),
    ].join("\n---\n\n");
  },
};

// ─── Markdown formatters ──────────────────────────────────────────

function formatOECD(data) {
  return [
    `## ${data.name}`,
    "",
    `**Adopted:** ${data.adopted} | **Updated:** ${data.updated}`,
    `**Adherent countries:** ${data.adherentCountries} | **Type:** ${data.type}`,
    `**URL:** ${data.url}`,
    "",
    data.summary,
    "",
    "### Five Principles",
    ...data.principles.map((p, i) => `${i + 1}. ${p}`),
    "",
    "### Key Updates (May 2024 Revision)",
    ...data.keyUpdates2024.map((u) => `- ${u}`),
    "",
    `**Governance:** ${data.governance}`,
    "",
  ].join("\n");
}

function formatG7(data) {
  return [
    `## ${data.name}`,
    "",
    `**Adopted:** ${data.adopted} | **Type:** ${data.type}`,
    `**URL:** ${data.url}`,
    "",
    data.summary,
    "",
    "### 11 Guiding Principles",
    ...data.guidingPrinciples.map((p, i) => `${i + 1}. ${p}`),
    "",
    "### Follow-Up: G7 Apulia Commitment (June 2024)",
    `**Date:** ${data.followUp.apulia.date}`,
    data.followUp.apulia.summary,
    `**URL:** ${data.followUp.apulia.url}`,
    "",
  ].join("\n");
}

function formatUN(data) {
  return [
    `## ${data.name}`,
    "",
    `**Adopted:** ${data.adopted} | **Type:** ${data.type}`,
    `**URL:** ${data.url}`,
    "",
    data.summary,
    "",
    "### Key Commitments",
    ...data.keyCommitments.map((c) => `- ${c}`),
    "",
    `**Context:** ${data.context}`,
    "",
  ].join("\n");
}

function formatUNESCO(data) {
  return [
    `## ${data.name}`,
    "",
    `**Adopted:** ${data.adopted} | **Member states:** ${data.memberStates}`,
    `**Type:** ${data.type}`,
    `**URL:** ${data.url}`,
    "",
    data.summary,
    "",
    "### Policy Areas",
    ...data.policyAreas.map((p) => `- ${p}`),
    "",
    "### Cross-Cutting Themes",
    ...data.crossCuttingThemes.map((t) => `- ${t}`),
    "",
    `**Implementation:** ${data.implementation}`,
    "",
  ].join("\n");
}

function formatBletchley(data) {
  return [
    `## AI Safety Summit Process`,
    "",
    `**URL:** ${data.url}`,
    "",
    ...data.summits.map((s) => [
      `### ${s.name} (${s.date})`,
      `**Location:** ${s.location}` +
        (s.signatories ? ` | **Signatories:** ${s.signatories} countries` : ""),
      "",
      s.summary,
      "",
      "**Key Points:**",
      ...s.keyPoints.map((p) => `- ${p}`),
      `**URL:** ${s.url}`,
      "",
    ].join("\n")),
  ].join("\n");
}

function formatISO(data) {
  return [
    `## ${data.name}`,
    "",
    `**Type:** ${data.type}`,
    `**Standards body:** ISO/IEC JTC 1/SC 42`,
    `**URL:** ${data.url}`,
    "",
    data.summary,
    "",
    "### Key Standards",
    ...data.standards.map((s) => [
      `#### ${s.id} — ${s.title}`,
      `**Published:** ${s.published}`,
      s.summary,
      `**URL:** ${s.url}`,
      "",
    ].join("\n")),
    "### Related Standards",
    ...data.relatedStandards.map((s) => `- ${s}`),
    "",
  ].join("\n");
}

function formatCouncilOfEurope(data) {
  return [
    `## Council of Europe Framework Convention on AI`,
    "",
    `**Adopted:** ${data.adopted} | **Type:** ${data.type}`,
    `**URL:** ${data.url}`,
    "",
    data.summary,
    "",
    "### Key Provisions",
    ...data.keyProvisions.map((p) => `- ${p}`),
    "",
    `**Scope:** ${data.scope}`,
    "",
    `**Status:** ${data.status}`,
    "",
    `**Signatories:** ${data.signatories}`,
    "",
  ].join("\n");
}

function formatRegional(data) {
  const rows = data.frameworks.map(
    (f) => `| ${f.region} | ${f.instrument} | ${f.status} | ${f.approach} |`
  );

  const table = [
    "| Region | Instrument | Status | Approach |",
    "|--------|-----------|--------|----------|",
    ...rows,
  ].join("\n");

  const details = data.frameworks.map((f) => [
    `### ${f.region}: ${f.instrument}`,
    `**Status:** ${f.status}`,
    `**Approach:** ${f.approach}`,
    "",
    f.summary,
    f.url ? `**URL:** ${f.url}` : "",
    f.regulations
      ? "\n**Regulations:**\n" +
        f.regulations.map((r) => `- ${r.name} (in force ${r.inForce})`).join("\n")
      : "",
    "",
  ].join("\n"));

  return [
    `## Regional AI Regulatory Frameworks`,
    "",
    `*Last updated: ${data.lastUpdated}*`,
    "",
    "### Overview",
    "",
    table,
    "",
    "### Detail by Region",
    "",
    ...details,
  ].join("\n");
}
