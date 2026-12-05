/**
 * Regional AI Governance -- Structured Reference Data
 *
 * Covers 8 jurisdictions with accurate information as of February 2026.
 * Exports a `REGIONAL` object with jurisdiction data and a
 * `toMarkdown(jurisdiction, topic)` helper that renders human-readable
 * markdown summaries.
 *
 * No external dependencies.
 */

export const REGIONAL = {
  // ── Jurisdictions ───────────────────────────────────────────────────

  jurisdictions: {
    china: {
      name: "China",
      iso: "CN",
      approach: "Comprehensive, sector-specific regulations",
      keyInstruments: [
        {
          name: "Generative AI Interim Measures",
          effectiveDate: "2023-08-15",
          issuer: "CAC",
          description:
            "Requires generative AI service providers to conduct security " +
            "assessments before public launch, implement content moderation, " +
            "enforce real-name registration for users, and ensure training " +
            "data legality. Applies to services offered to the public within " +
            "mainland China.",
        },
        {
          name: "Algorithm Recommendation Regulations",
          effectiveDate: "2022-03-01",
          issuer: "CAC",
          description:
            "Regulates algorithmic recommendation systems. Requires algorithm " +
            "registry with the CAC, transparency about algorithmic logic, and " +
            "the ability for users to opt out of personalised recommendations. " +
            "Prohibits practices that harm national security or public interest.",
        },
        {
          name: "Deep Synthesis Regulations",
          effectiveDate: "2023-01-10",
          issuer: "CAC",
          description:
            "Governs deep synthesis technologies (deepfakes, AI-generated " +
            "media). Mandates labelling of AI-generated content, real-name " +
            "registration for users of deep synthesis services, and " +
            "traceability of generated content.",
        },
        {
          name: "AI Safety Governance Framework",
          status: "draft",
          year: 2024,
          issuer: "TC260 / CAC",
          description:
            "Draft framework outlining comprehensive AI safety governance " +
            "principles, risk classification, and safety requirements for AI " +
            "systems across sectors. Intended to consolidate and extend " +
            "existing sector-specific regulations.",
        },
      ],
      regulators: [
        {
          name: "Cyberspace Administration of China",
          abbreviation: "CAC",
          role: "Primary AI regulator. Oversees algorithm registry, generative AI approvals, and internet content governance.",
        },
        {
          name: "Ministry of Industry and Information Technology",
          abbreviation: "MIIT",
          role: "Regulates AI in industrial applications, telecommunications, and technology standards.",
        },
        {
          name: "Ministry of Science and Technology",
          abbreviation: "MOST",
          role: "Coordinates AI research policy, ethics guidelines, and national AI development strategy.",
        },
      ],
      recentDevelopments: [
        "All generative AI services targeting mainland China require CAC security assessment and filing before launch.",
        "Algorithm registry system operational -- companies must register recommendation algorithms with the CAC.",
        "Over 100 generative AI services have received CAC approval as of early 2026.",
        "AI Safety Governance Framework under active development, expected to provide unified risk-based approach.",
      ],
    },

    uk: {
      name: "United Kingdom",
      iso: "GB",
      approach: "Pro-innovation, sector-based, no single AI law",
      keyInstruments: [
        {
          name: "AI Regulation White Paper",
          publishedDate: "2023-03-29",
          issuer: "DSIT",
          description:
            "Sets out the UK's pro-innovation framework based on five cross-" +
            "sector principles (safety, transparency, fairness, accountability, " +
            "contestability). Relies on existing sector regulators rather than " +
            "creating a new AI-specific regulator.",
        },
        {
          name: "AI Safety Institute (AISI)",
          establishedDate: "2023-11-01",
          issuer: "DSIT",
          description:
            "Established at the Bletchley Park AI Safety Summit. Conducts " +
            "pre-deployment safety evaluations of frontier AI models, publishes " +
            "research on AI risks, and collaborates internationally on AI " +
            "safety standards. World's first government-backed AI safety " +
            "evaluation body.",
        },
        {
          name: "Bletchley Declaration",
          date: "2023-11-01",
          description:
            "The UK hosted the first global AI Safety Summit at Bletchley Park, " +
            "producing the Bletchley Declaration signed by 28 countries. " +
            "Established international consensus on the need for AI safety " +
            "cooperation.",
        },
      ],
      regulators: [
        {
          name: "AI Safety Institute",
          abbreviation: "AISI",
          role: "Frontier model safety evaluation, AI safety research, international cooperation on AI safety standards.",
        },
        {
          name: "Information Commissioner's Office",
          abbreviation: "ICO",
          role: "Data protection and privacy in AI systems under UK GDPR.",
        },
        {
          name: "Office of Communications",
          abbreviation: "Ofcom",
          role: "AI in online safety, broadcasting, and telecommunications.",
        },
        {
          name: "Competition and Markets Authority",
          abbreviation: "CMA",
          role: "AI in competition and consumer markets. Published foundation models market study (2023).",
        },
        {
          name: "Financial Conduct Authority",
          abbreviation: "FCA",
          role: "AI in financial services, algorithmic trading, consumer credit decisions.",
        },
        {
          name: "Medicines and Healthcare products Regulatory Agency",
          abbreviation: "MHRA",
          role: "AI in medical devices and healthcare applications.",
        },
      ],
      recentDevelopments: [
        "Cross-regulator coordination advancing through the Digital Regulation Cooperation Forum (DRCF).",
        "AI Safety Institute actively evaluating frontier models from leading developers before and after deployment.",
        "Parliament considering an AI (Regulation) Bill to establish statutory footing for cross-sector AI principles.",
        "UK positioned as a bridge between US pro-innovation and EU regulatory approaches.",
      ],
    },

    singapore: {
      name: "Singapore",
      iso: "SG",
      approach: "Voluntary, innovation-friendly",
      keyInstruments: [
        {
          name: "Model AI Governance Framework",
          publishedDate: "2019-01-23",
          updatedDate: "2020-01-21",
          issuer: "IMDA / PDPC",
          description:
            "Voluntary framework providing practical guidance on deploying AI " +
            "responsibly. Organised around four pillars: internal governance, " +
            "risk assessment, operations management, and stakeholder interaction. " +
            "Widely adopted by Singapore-based organisations.",
        },
        {
          name: "AI Verify",
          launchedDate: "2023-06-07",
          issuer: "IMDA",
          description:
            "AI testing framework and software toolkit, open-sourced in 2023. " +
            "Enables organisations to validate AI system performance against " +
            "internationally recognised governance principles through " +
            "standardised technical tests and process checks.",
        },
        {
          name: "Advisory Guidelines on Use of Personal Data in AI",
          issuer: "PDPC",
          description:
            "Guidance on how the Personal Data Protection Act (PDPA) applies " +
            "to AI systems that process personal data. Covers consent, " +
            "notification, and purpose limitation for AI use cases.",
        },
      ],
      regulators: [
        {
          name: "Infocomm Media Development Authority",
          abbreviation: "IMDA",
          role: "Leads AI governance framework development, AI Verify toolkit, and digital economy regulation.",
        },
        {
          name: "Personal Data Protection Commission",
          abbreviation: "PDPC",
          role: "Data protection oversight for AI systems processing personal data under the PDPA.",
        },
      ],
      recentDevelopments: [
        "AI Governance Framework for Generative AI published in 2024, extending guidance to foundation models and generative AI applications.",
        "AI Verify Foundation established as an open-source community to drive international adoption of AI testing standards.",
        "Singapore actively contributing to ASEAN AI governance harmonisation efforts.",
      ],
    },

    brazil: {
      name: "Brazil",
      iso: "BR",
      approach: "Comprehensive legislation in progress",
      keyInstruments: [
        {
          name: "AI Bill (PL 2338/2023)",
          status: "in progress",
          approvedBySenate: "2024-12-10",
          currentStage: "Chamber of Deputies",
          description:
            "Comprehensive AI legislation modelled on a risk-based approach " +
            "similar to the EU AI Act. Defines AI systems, establishes risk " +
            "categories (excessive, high, and general risk), mandates impact " +
            "assessments for high-risk AI, and proposes creation of a national " +
            "AI authority. Approved by the Brazilian Senate in December 2024, " +
            "now under consideration in the Chamber of Deputies.",
        },
        {
          name: "Lei Geral de Protecao de Dados (LGPD)",
          effectiveDate: "2020-09-18",
          issuer: "ANPD",
          description:
            "Brazil's general data protection law, modelled on the EU GDPR. " +
            "Applies to AI systems processing personal data. The ANPD (National " +
            "Data Protection Authority) has issued guidance on automated " +
            "decision-making under the LGPD.",
        },
      ],
      regulators: [
        {
          name: "National AI Authority (ANAI)",
          status: "proposed",
          description:
            "Proposed by the AI Bill (PL 2338/2023). Would serve as the dedicated AI regulator with powers to set standards, conduct audits, and enforce the AI law. Not yet established.",
        },
        {
          name: "National Data Protection Authority",
          abbreviation: "ANPD",
          role: "Currently oversees AI-related data protection issues under the LGPD. May coordinate with ANAI once established.",
        },
      ],
      recentDevelopments: [
        "AI Bill (PL 2338/2023) approved by the Senate in December 2024, now being debated in the Chamber of Deputies.",
        "Risk-based approach similar to EU AI Act, with categories for excessive, high, and general risk AI systems.",
        "ANPD has been issuing guidance on automated decision-making and AI under the LGPD.",
        "Active civil society engagement in the legislative process.",
      ],
    },

    canada: {
      name: "Canada",
      iso: "CA",
      approach: "Was pursuing comprehensive law, now reset",
      keyInstruments: [
        {
          name: "Artificial Intelligence and Data Act (AIDA)",
          status: "dead",
          deathDate: "2025-01-06",
          description:
            "Part III of Bill C-27 (Digital Charter Implementation Act). Would " +
            "have established Canada's first comprehensive AI law, including a " +
            "risk-based framework and requirements for high-impact AI systems. " +
            "Died on the Order Paper when Parliament was prorogued in January 2025. " +
            "New legislation would need to be introduced in a future session.",
        },
        {
          name: "Voluntary Code of Conduct for Responsible Development and Management of Advanced Generative AI Systems",
          publishedDate: "2023-09-27",
          issuer: "ISED",
          description:
            "Voluntary code encouraging companies developing generative AI to " +
            "adopt safety measures, transparency practices, and accountability " +
            "mechanisms. Provides interim guidance while comprehensive " +
            "legislation was being developed.",
        },
        {
          name: "OSFI AI/ML Guidance",
          issuer: "OSFI",
          description:
            "Guidance from the Office of the Superintendent of Financial " +
            "Institutions on the use of AI and machine learning in federally " +
            "regulated financial institutions. Covers model risk management, " +
            "governance, and oversight requirements.",
        },
      ],
      regulators: [
        {
          name: "No dedicated AI regulator",
          description:
            "Canada does not currently have a dedicated AI regulatory body. AI governance is distributed across sector-specific regulators.",
        },
        {
          name: "Office of the Privacy Commissioner",
          abbreviation: "OPC",
          role: "Oversees privacy aspects of AI systems under PIPEDA and provincial privacy laws.",
        },
        {
          name: "Office of the Superintendent of Financial Institutions",
          abbreviation: "OSFI",
          role: "AI governance in federally regulated financial institutions.",
        },
      ],
      recentDevelopments: [
        "AIDA died with Bill C-27 when Parliament was prorogued in January 2025.",
        "Post-election legislative landscape uncertain; new AI legislation would need fresh introduction.",
        "Voluntary Code of Conduct remains the primary federal-level AI guidance.",
        "Provincial-level AI initiatives continuing, particularly in Quebec and Ontario.",
      ],
    },

    japan: {
      name: "Japan",
      iso: "JP",
      approach: "Soft law, voluntary guidelines",
      keyInstruments: [
        {
          name: "AI Guidelines for Business (v1.0)",
          publishedDate: "2024-04-19",
          issuer: "METI / MIC",
          description:
            "Comprehensive voluntary guidelines for businesses developing, " +
            "providing, and using AI. Covers risk management, transparency, " +
            "fairness, privacy, safety, and accountability. Jointly issued by " +
            "METI and MIC. Represents Japan's primary AI governance instrument.",
        },
        {
          name: "Social Principles of Human-Centric AI",
          publishedDate: "2019-03-29",
          issuer: "Cabinet Office",
          description:
            "High-level principles establishing Japan's human-centric approach " +
            "to AI governance. Seven principles: human-centric, education and " +
            "literacy, privacy protection, security, fair competition, fairness " +
            "accountability and transparency, and innovation.",
        },
        {
          name: "Hiroshima AI Process",
          date: "2023-05-19",
          issuer: "G7 Presidency (Japan)",
          description:
            "Japan-led G7 initiative on AI governance. Produced the " +
            "Hiroshima Process International Guiding Principles and a " +
            "voluntary Code of Conduct for organisations developing advanced " +
            "AI systems. Emphasises interoperable governance approaches.",
        },
      ],
      regulators: [
        {
          name: "Ministry of Economy, Trade and Industry",
          abbreviation: "METI",
          role: "Co-leads AI governance alongside MIC. Issues business-facing AI guidelines and coordinates industry engagement.",
        },
        {
          name: "Ministry of Internal Affairs and Communications",
          abbreviation: "MIC",
          role: "Co-leads AI governance. Oversees telecommunications and media aspects of AI regulation.",
        },
        {
          name: "No dedicated AI regulator",
          description: "Japan relies on existing ministries and a soft-law approach rather than a dedicated AI regulatory body.",
        },
      ],
      recentDevelopments: [
        "AI Guidelines for Business v1.0 published in April 2024, consolidating previous guidance.",
        "Leading G7 AI governance through the Hiroshima AI Process framework.",
        "AI safety cooperation agreements with the US, UK, and EU.",
        "Continuing soft-law approach with no immediate plans for binding AI-specific legislation.",
      ],
    },

    korea: {
      name: "South Korea",
      iso: "KR",
      approach: "Moving to hard law",
      keyInstruments: [
        {
          name: "AI Basic Act",
          passedDate: "2024-12-26",
          effectiveDate: "~2025-06",
          issuer: "National Assembly",
          description:
            "Landmark AI legislation passed by the National Assembly in " +
            "December 2024. Defines AI and AI systems, establishes an AI " +
            "Committee under the Prime Minister, introduces a risk-based " +
            "framework distinguishing high-impact AI, requires impact " +
            "assessments for high-risk AI systems, and sets transparency " +
            "obligations. First comprehensive AI law in East Asia.",
        },
        {
          name: "Personal Information Protection Act (PIPA)",
          issuer: "PIPC",
          description:
            "South Korea's comprehensive data protection law. Applies to AI " +
            "systems processing personal information. Amended in 2023 to " +
            "address automated decision-making, giving individuals the right " +
            "to explanation and objection.",
        },
      ],
      regulators: [
        {
          name: "AI Committee",
          parentBody: "Prime Minister's Office",
          status: "established by AI Basic Act",
          role: "High-level coordination body for national AI policy. Established under the AI Basic Act to oversee AI governance across government.",
        },
        {
          name: "Personal Information Protection Commission",
          abbreviation: "PIPC",
          role: "Data protection regulator overseeing AI systems that process personal information under PIPA.",
        },
      ],
      recentDevelopments: [
        "AI Basic Act passed by the National Assembly in December 2024, effective approximately mid-2025.",
        "AI Basic Act defines AI systems, establishes the AI Committee, and requires impact assessments for high-risk AI.",
        "PIPA amendments strengthen rights related to automated decision-making.",
        "South Korea positioning itself as a leader in responsible AI governance in the Asia-Pacific region.",
      ],
    },

    india: {
      name: "India",
      iso: "IN",
      approach: "Evolving, light-touch",
      keyInstruments: [
        {
          name: "Digital Personal Data Protection Act (DPDP Act)",
          passedDate: "2023-08-11",
          issuer: "Parliament of India",
          description:
            "India's comprehensive data protection law. Applies to AI systems " +
            "processing digital personal data. Establishes consent-based " +
            "processing framework, data fiduciary obligations, and the Data " +
            "Protection Board of India. Implementing rules still being " +
            "finalised as of early 2026.",
        },
        {
          name: "NITI Aayog Responsible AI Principles",
          publishedDate: "2021",
          issuer: "NITI Aayog",
          description:
            "Set of responsible AI principles published by India's policy " +
            "think tank. Covers safety, inclusivity, transparency, " +
            "accountability, and privacy. Non-binding guidance intended to " +
            "shape India's approach to AI governance.",
        },
        {
          name: "INDIAai Platform",
          issuer: "MeitY / NeGD",
          description:
            "National AI portal providing resources, datasets, and " +
            "coordination for India's AI ecosystem. Serves as a hub for " +
            "AI research, policy, and industry engagement.",
        },
      ],
      regulators: [
        {
          name: "No AI-specific regulator",
          description:
            "India does not have a dedicated AI regulatory body. AI governance is distributed across sector regulators.",
        },
        {
          name: "Ministry of Electronics and Information Technology",
          abbreviation: "MeitY",
          role: "Primary government ministry for IT and AI policy. Issued advisories on AI labelling and deepfakes.",
        },
        {
          name: "Securities and Exchange Board of India",
          abbreviation: "SEBI",
          role: "AI governance in securities markets.",
        },
        {
          name: "Reserve Bank of India",
          abbreviation: "RBI",
          role: "AI governance in banking and financial services.",
        },
        {
          name: "Insurance Regulatory and Development Authority of India",
          abbreviation: "IRDAI",
          role: "AI governance in insurance sector.",
        },
      ],
      recentDevelopments: [
        "MeitY advisory on AI labelling and disclosure issued in 2024.",
        "Digital India Act (proposed) may include AI-specific provisions when introduced.",
        "DPDP Act implementing rules still being finalised, will affect AI data processing.",
        "Growing focus on sovereign AI capabilities and domestic AI model development.",
        "No specific AI law enacted; governance relies on sector regulators and existing legal frameworks.",
      ],
    },
  },

  // ── toMarkdown() ──────────────────────────────────────────────────────

  /**
   * Render jurisdiction data as markdown.
   *
   * @param {string} jurisdiction - Jurisdiction key (e.g. "china", "uk") or
   *   "all" for a summary table of every jurisdiction.
   * @param {string} [topic] - Optional topic filter. Supported values:
   *   "instruments", "regulators", "developments". If omitted, returns the
   *   full profile for the jurisdiction.
   * @returns {string} Markdown-formatted text.
   */
  toMarkdown(jurisdiction, topic) {
    if (!jurisdiction || jurisdiction.trim() === "") {
      return (
        'Please specify a jurisdiction (e.g. "china", "uk", "singapore") ' +
        'or "all" for a summary table.\n\n' +
        `Available jurisdictions: ${Object.keys(this.jurisdictions).join(", ")}`
      );
    }

    const key = jurisdiction.trim().toLowerCase().replace(/[_\- ]/g, "");

    // Aliases for common variations
    const aliases = {
      all: "all",
      china: "china",
      cn: "china",
      uk: "uk",
      unitedkingdom: "uk",
      gb: "uk",
      singapore: "singapore",
      sg: "singapore",
      brazil: "brazil",
      br: "brazil",
      brasil: "brazil",
      canada: "canada",
      ca: "canada",
      japan: "japan",
      jp: "japan",
      korea: "korea",
      southkorea: "korea",
      kr: "korea",
      rok: "korea",
      india: "india",
      in: "india",
    };

    const resolved = aliases[key];

    if (!resolved) {
      return (
        `Unknown jurisdiction "${jurisdiction}". ` +
        `Available: ${Object.keys(this.jurisdictions).join(", ")}, or "all".`
      );
    }

    if (resolved === "all") {
      return renderSummaryTable(this.jurisdictions);
    }

    const data = this.jurisdictions[resolved];
    if (!data) {
      return `No data found for jurisdiction "${jurisdiction}".`;
    }

    const normalisedTopic = topic
      ? topic.toLowerCase().replace(/[_\-]/g, "").trim()
      : null;

    if (!normalisedTopic) {
      return renderFullJurisdiction(data);
    }

    const topicHandlers = {
      instruments: () => renderInstruments(data),
      keyinstruments: () => renderInstruments(data),
      laws: () => renderInstruments(data),
      legislation: () => renderInstruments(data),
      regulators: () => renderRegulators(data),
      authorities: () => renderRegulators(data),
      developments: () => renderDevelopments(data),
      recentdevelopments: () => renderDevelopments(data),
      recent: () => renderDevelopments(data),
      approach: () => renderApproach(data),
    };

    const handler = topicHandlers[normalisedTopic];
    if (handler) {
      return handler();
    }

    return (
      `No section found matching "${topic}" for ${data.name}. ` +
      `Available topics: instruments, regulators, developments, approach.`
    );
  },
};

// ---------------------------------------------------------------------------
// Internal render helpers
// ---------------------------------------------------------------------------

function renderSummaryTable(jurisdictions) {
  const lines = [
    "# Regional AI Governance -- Summary",
    "",
    "| Jurisdiction | ISO | Approach | Key Regulators | Status |",
    "|---|---|---|---|---|",
  ];

  for (const [, data] of Object.entries(jurisdictions)) {
    const regulatorNames = data.regulators
      .map((r) => r.abbreviation || r.name)
      .filter((n) => !n.startsWith("No "))
      .slice(0, 3)
      .join(", ");

    const latestDev =
      data.recentDevelopments.length > 0
        ? data.recentDevelopments[0].substring(0, 60) + "..."
        : "N/A";

    lines.push(
      `| **${data.name}** | ${data.iso} | ${data.approach} | ${regulatorNames} | ${latestDev} |`
    );
  }

  lines.push("");
  lines.push("---");
  lines.push("");

  // Add a brief narrative for each jurisdiction
  for (const [, data] of Object.entries(jurisdictions)) {
    lines.push(`### ${data.name} (${data.iso})`);
    lines.push("");
    lines.push(`**Approach:** ${data.approach}`);
    lines.push("");
    lines.push(`**Key instruments:** ${data.keyInstruments.map((i) => i.name).join("; ")}`);
    lines.push("");
  }

  return lines.join("\n");
}

function renderFullJurisdiction(data) {
  const sections = [
    `# ${data.name} (${data.iso}) -- AI Governance`,
    "",
    `**Approach:** ${data.approach}`,
    "",
    renderInstruments(data),
    "",
    "---",
    "",
    renderRegulators(data),
    "",
    "---",
    "",
    renderDevelopments(data),
  ];

  return sections.join("\n");
}

function renderApproach(data) {
  return [
    `## ${data.name} -- Regulatory Approach`,
    "",
    data.approach,
  ].join("\n");
}

function renderInstruments(data) {
  const lines = [`## Key Instruments`, ""];

  for (const inst of data.keyInstruments) {
    lines.push(`### ${inst.name}`);
    lines.push("");

    const meta = [];
    if (inst.effectiveDate) meta.push(`**Effective:** ${inst.effectiveDate}`);
    if (inst.publishedDate) meta.push(`**Published:** ${inst.publishedDate}`);
    if (inst.passedDate) meta.push(`**Passed:** ${inst.passedDate}`);
    if (inst.launchedDate) meta.push(`**Launched:** ${inst.launchedDate}`);
    if (inst.establishedDate) meta.push(`**Established:** ${inst.establishedDate}`);
    if (inst.date) meta.push(`**Date:** ${inst.date}`);
    if (inst.updatedDate) meta.push(`**Updated:** ${inst.updatedDate}`);
    if (inst.year) meta.push(`**Year:** ${inst.year}`);
    if (inst.issuer) meta.push(`**Issuer:** ${inst.issuer}`);
    if (inst.status) meta.push(`**Status:** ${inst.status}`);
    if (inst.currentStage) meta.push(`**Current stage:** ${inst.currentStage}`);
    if (inst.approvedBySenate) meta.push(`**Approved by Senate:** ${inst.approvedBySenate}`);
    if (inst.effectiveDate && inst.effectiveDate.startsWith("~")) {
      meta.push(`**Effective:** ${inst.effectiveDate}`);
    }
    if (inst.deathDate) meta.push(`**Died:** ${inst.deathDate}`);

    if (meta.length > 0) {
      lines.push(meta.join(" | "));
      lines.push("");
    }

    lines.push(inst.description);
    lines.push("");
  }

  return lines.join("\n");
}

function renderRegulators(data) {
  const lines = [`## Regulators`, ""];

  for (const reg of data.regulators) {
    if (reg.abbreviation) {
      lines.push(`### ${reg.name} (${reg.abbreviation})`);
    } else {
      lines.push(`### ${reg.name}`);
    }
    lines.push("");
    if (reg.role) {
      lines.push(reg.role);
    }
    if (reg.description) {
      lines.push(reg.description);
    }
    if (reg.status) {
      lines.push(`**Status:** ${reg.status}`);
    }
    if (reg.parentBody) {
      lines.push(`**Parent body:** ${reg.parentBody}`);
    }
    lines.push("");
  }

  return lines.join("\n");
}

function renderDevelopments(data) {
  const lines = [`## Recent Developments`, ""];

  for (const dev of data.recentDevelopments) {
    lines.push(`- ${dev}`);
  }

  return lines.join("\n");
}
