/**
 * Sustainability Governance Frameworks - Structured Reference Data
 *
 * Accurate as of February 2026.
 * Covers: CSRD, CSDDD, EU Taxonomy, SEC Climate Disclosure, ISSB Standards,
 * TNFD, GHG Protocol, SBTi, and AI & Sustainability intersection.
 *
 * This module exports a structured SUSTAINABILITY object and a
 * `toMarkdown(framework, topic)` helper that renders human-readable markdown.
 *
 * No external dependencies.
 */

export const SUSTAINABILITY = {
  frameworks: {
    csrd: {
      id: "csrd",
      title: "Corporate Sustainability Reporting Directive (CSRD)",
      officialReference: "Directive (EU) 2022/2464",
      status: "In force, phased implementation",
      effectiveDate: "2024-01-01",
      scope: "EU companies and certain non-EU companies with substantial EU activity, phased by size",
      keyRequirements: [
        "Report in accordance with European Sustainability Reporting Standards (ESRS), adopted via delegated act July 2023",
        "Double materiality assessment required: both impact materiality and financial materiality",
        "Limited assurance on sustainability reports initially, with a pathway to reasonable assurance",
        "Digital tagging of sustainability information using ESEF/XBRL taxonomy",
        "Sustainability report must be part of the management report",
        "Independent third-party assurance required",
        "Covers environmental, social, and governance matters across the value chain",
      ],
      phases: [
        {
          date: "2024-01-01",
          description: "Large public-interest entities with >500 employees (already subject to NFRD). First reports due in 2025 for FY 2024.",
        },
        {
          date: "2025-01-01",
          description: "Large companies meeting at least 2 of 3 criteria: >250 employees, >EUR 50M net revenue, >EUR 25M total assets. First reports due in 2026 for FY 2025.",
        },
        {
          date: "2026-01-01",
          description: "Listed SMEs, small and non-complex credit institutions, and captive insurance undertakings. First reports due in 2027 for FY 2026. Opt-out available until January 2028.",
        },
      ],
      enforcement: "Member States must transpose into national law. National competent authorities supervise compliance. Non-compliance may result in penalties as defined by each Member State.",
      urls: {
        primary: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32022L2464",
        esrs: "https://www.efrag.org/lab6",
      },
    },

    csddd: {
      id: "csddd",
      title: "Corporate Sustainability Due Diligence Directive (CSDDD)",
      officialReference: "Directive (EU) 2024/1760",
      status: "In force, phased implementation beginning July 2027",
      effectiveDate: "2024-07-25",
      scope: "Large EU and non-EU companies exceeding employee and turnover thresholds, including their value chains",
      keyRequirements: [
        "Identify, prevent, mitigate, and account for actual and potential adverse human rights and environmental impacts",
        "Due diligence across the full value chain, including upstream and downstream partners",
        "Adopt and implement a climate transition plan aligned with the Paris Agreement 1.5C target",
        "Establish and maintain a complaints procedure for affected stakeholders",
        "Meaningful engagement with stakeholders throughout the due diligence process",
        "Public reporting on due diligence policies, processes, and findings",
        "Directors' duty of care includes overseeing due diligence implementation",
      ],
      phases: [
        {
          date: "2027-07-26",
          description: "Companies with >5,000 employees and >EUR 1.5B worldwide net turnover",
        },
        {
          date: "2028-07-26",
          description: "Companies with >3,000 employees and >EUR 900M worldwide net turnover",
        },
        {
          date: "2029-07-26",
          description: "Companies with >1,000 employees and >EUR 450M worldwide net turnover",
        },
      ],
      enforcement: "Civil liability for failure to conduct adequate due diligence, allowing victims to seek compensation. Member State supervisory authorities can impose fines of up to 5% of worldwide net turnover. Administrative sanctions and remedial orders.",
      urls: {
        primary: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024L1760",
      },
    },

    euTaxonomy: {
      id: "euTaxonomy",
      title: "EU Taxonomy Regulation",
      officialReference: "Regulation (EU) 2020/852",
      status: "In force, disclosure obligations phased in since January 2022",
      effectiveDate: "2020-07-12",
      scope: "Financial market participants offering products in the EU, large undertakings subject to CSRD/NFRD, and the EU and Member States when setting public measures or standards for green financial products",
      keyRequirements: [
        "Classification system defining six environmental objectives for determining environmentally sustainable economic activities",
        "Six objectives: climate change mitigation, climate change adaptation, sustainable use and protection of water and marine resources, transition to a circular economy, pollution prevention and control, protection and restoration of biodiversity and ecosystems",
        "Technical Screening Criteria (TSC) define 'substantial contribution' thresholds for each objective",
        "Activities must meet TSC for at least one objective, do no significant harm (DNSH) to the others, and comply with minimum social safeguards",
        "Reporting on taxonomy-eligible and taxonomy-aligned proportions of revenue, capital expenditure (CapEx), and operating expenditure (OpEx)",
        "Financial undertakings must disclose the taxonomy-alignment of their portfolios (Green Asset Ratio, etc.)",
      ],
      enforcement: "Disclosure obligations enforced by national competent authorities under CSRD/NFRD frameworks. Greenwashing claims may trigger additional regulatory scrutiny.",
      urls: {
        primary: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32020R0852",
        compass: "https://ec.europa.eu/sustainable-finance-taxonomy/",
      },
    },

    secClimate: {
      id: "secClimate",
      title: "SEC Climate-Related Disclosure Rules",
      officialReference: "SEC Final Rule 33-11275",
      status: "Final rules adopted March 2024; partially stayed pending litigation in the 8th Circuit Court of Appeals. Implementation significantly delayed as of February 2026.",
      effectiveDate: "2024-03-06",
      scope: "SEC-registered public companies (domestic issuers and foreign private issuers)",
      keyRequirements: [
        "Disclose climate-related risks that have materially impacted or are reasonably likely to materially impact business strategy, results of operations, or financial condition",
        "Describe board oversight and management's role in governing climate-related risks",
        "Disclose Scope 1 and Scope 2 GHG emissions for Large Accelerated Filers and Accelerated Filers (phased in), subject to materiality threshold",
        "Scope 3 emissions disclosure was dropped from the final rule",
        "Disclose climate-related targets, goals, and transition plans if material",
        "Financial statement footnote disclosures for costs and losses from severe weather events and other natural conditions exceeding 1% of pretax income",
        "Attestation of Scope 1 and 2 emissions at limited assurance, moving to reasonable assurance for Large Accelerated Filers",
      ],
      litigation: {
        description: "Multiple legal challenges consolidated in the 8th Circuit Court of Appeals. The SEC voluntarily stayed the rules in April 2024 pending resolution. As of February 2026, the litigation remains unresolved and implementation timelines are uncertain.",
        court: "United States Court of Appeals for the Eighth Circuit",
        status: "Pending",
      },
      enforcement: "SEC enforcement through its Division of Corporation Finance review process and potential enforcement actions for material misstatements or omissions.",
      urls: {
        primary: "https://www.sec.gov/rules/final/2024/33-11275.pdf",
        factSheet: "https://www.sec.gov/files/33-11275-fact-sheet.pdf",
      },
    },

    issb: {
      id: "issb",
      title: "ISSB Sustainability Disclosure Standards (IFRS S1 and S2)",
      officialReference: "IFRS S1 (General), IFRS S2 (Climate)",
      status: "Effective for annual reporting periods beginning on or after January 1, 2024. Adoption depends on individual jurisdictions.",
      effectiveDate: "2024-01-01",
      scope: "Entities preparing general purpose financial reports, as adopted or endorsed by individual jurisdictions",
      keyRequirements: [
        "IFRS S1: Disclose material information about sustainability-related risks and opportunities across all ESG topics, using the four pillars: Governance, Strategy, Risk Management, Metrics & Targets",
        "IFRS S2: Disclose material information about climate-related risks and opportunities, including physical and transition risks",
        "Built on the TCFD framework (TCFD disbanded October 2023; monitoring responsibilities transferred to ISSB)",
        "Industry-based disclosure guidance derived from SASB Standards",
        "Cross-industry and industry-specific metrics required",
        "Transition reliefs available in the first year, including relief from Scope 3 emissions reporting and comparative information",
        "Connected financial and sustainability reporting to support investor decision-making",
      ],
      adoption: [
        { jurisdiction: "United Kingdom", status: "UK Sustainability Disclosure Standards (UK SDS) under endorsement process" },
        { jurisdiction: "Australia", status: "AASB adopted modified ISSB standards for mandatory reporting, phased from 2025" },
        { jurisdiction: "Canada", status: "CSSB developing Canadian Sustainability Disclosure Standards based on ISSB" },
        { jurisdiction: "Japan", status: "SSBJ developing Japanese standards aligned with ISSB, expected 2025-2026" },
        { jurisdiction: "Singapore", status: "Mandatory ISSB-aligned climate reporting for listed companies from FY 2025" },
        { jurisdiction: "Nigeria", status: "Early adopter, mandated ISSB-aligned reporting for listed entities" },
        { jurisdiction: "Brazil", status: "CVM adopted sustainability reporting aligned with ISSB, phased in from 2026" },
      ],
      enforcement: "Varies by jurisdiction. Enforcement depends on how each country adopts or endorses ISSB standards into local regulatory frameworks.",
      urls: {
        primary: "https://www.ifrs.org/issued-standards/ifrs-sustainability-standards-navigator/",
        s1: "https://www.ifrs.org/issued-standards/ifrs-sustainability-standards-navigator/ifrs-s1-general-requirements/",
        s2: "https://www.ifrs.org/issued-standards/ifrs-sustainability-standards-navigator/ifrs-s2-climate-related-disclosures/",
      },
    },

    tnfd: {
      id: "tnfd",
      title: "Taskforce on Nature-related Financial Disclosures (TNFD)",
      officialReference: "TNFD Recommendations v1.0",
      status: "Final recommendations published September 2023. Voluntary framework gaining institutional support.",
      effectiveDate: "2023-09-18",
      scope: "All organisations, with focus on corporates and financial institutions with nature-related dependencies and impacts",
      keyRequirements: [
        "14 recommended disclosures across four pillars: Governance, Strategy, Risk & Impact Management, and Metrics & Targets",
        "LEAP approach for nature-related assessment: Locate interfaces with nature, Evaluate dependencies and impacts, Assess material risks and opportunities, Prepare to respond and report",
        "Sector-specific guidance for priority sectors (e.g., agriculture, mining, financial services)",
        "Alignment with ISSB/IFRS S1 structure and GRI Standards",
        "Location-specific assessment of nature-related dependencies and impacts",
        "Disclosure of metrics related to biodiversity, water, land-use, and ecosystem services",
        "Integration of nature-related considerations into enterprise risk management",
      ],
      enforcement: "Voluntary framework. However, increasing regulatory momentum: France's Article 29 already requires biodiversity reporting; EU CSRD ESRS E4 (Biodiversity) aligns closely with TNFD. Over 1,200 organisations have registered as TNFD Adopters as of early 2026.",
      urls: {
        primary: "https://tnfd.global/recommendations-of-the-tnfd/",
        guidance: "https://tnfd.global/publication/additional-guidance-on-the-leap-approach/",
      },
    },

    ghgProtocol: {
      id: "ghgProtocol",
      title: "Greenhouse Gas Protocol",
      officialReference: "GHG Protocol Corporate Standard, Scope 3 Standard, Product Standard",
      status: "Established and widely adopted. Land Sector and Removals Guidance published 2024.",
      effectiveDate: "2001-10-01",
      scope: "Any organisation seeking to measure and report greenhouse gas emissions. Most widely used GHG accounting standard globally.",
      keyRequirements: [
        "Corporate Standard: accounting and reporting of Scope 1 (direct) and Scope 2 (indirect from purchased energy) emissions",
        "Scope 3 Standard: accounting and reporting of all other indirect emissions across the value chain (15 upstream and downstream categories)",
        "Product Life Cycle Standard: assessing full life cycle emissions of individual products",
        "Land Sector and Removals Guidance (2024): accounting for emissions and removals from land use, land-use change, bioenergy, carbon dioxide removal (CDR) technologies, and carbon credits",
        "Five accounting principles: relevance, completeness, consistency, transparency, accuracy",
        "Organisational boundaries set by equity share or control approach",
        "Base year and recalculation policies for tracking progress over time",
      ],
      enforcement: "Voluntary standard, but referenced and mandated by many regulatory frameworks (CSRD, SEC, ISSB, CDP, SBTi). De facto requirement for any credible climate disclosure.",
      urls: {
        primary: "https://ghgprotocol.org/",
        corporateStandard: "https://ghgprotocol.org/corporate-standard",
        scope3: "https://ghgprotocol.org/standards/scope-3-standard",
        lsar: "https://ghgprotocol.org/land-sector-and-removals-guidance",
      },
    },

    sbti: {
      id: "sbti",
      title: "Science Based Targets initiative (SBTi)",
      officialReference: "SBTi Corporate Net-Zero Standard v1.0, FLAG Guidance, FI Net-Zero Standard",
      status: "Operational. Over 7,000 companies committed. Corporate Net-Zero Standard v1.0 published October 2021.",
      effectiveDate: "2015-06-01",
      scope: "Companies and financial institutions of any size or sector seeking to set GHG emission reduction targets aligned with climate science",
      keyRequirements: [
        "Near-term targets: 5-10 year emission reduction targets aligned with limiting warming to 1.5C",
        "Long-term targets: reduce emissions by at least 90% by no later than 2050 across Scopes 1, 2, and 3",
        "Net-zero: neutralise residual emissions (max 10%) through permanent carbon removal",
        "Forest, Land and Agriculture (FLAG) Guidance (2022): sector-specific target-setting for land-intensive sectors including deforestation and land-use change",
        "Financial Institutions Net-Zero Standard: portfolio-level targets for banks, asset managers, asset owners, and insurance companies",
        "Annual progress reporting and target revalidation every five years",
        "Targets validated by SBTi against the latest climate science (IPCC pathways)",
      ],
      enforcement: "Voluntary initiative. Companies that fail to submit targets within 24 months of commitment are removed from the committed list. Validated targets can be revoked if companies fail to report progress or are found to have materially misrepresented data.",
      urls: {
        primary: "https://sciencebasedtargets.org/",
        netZeroStandard: "https://sciencebasedtargets.org/net-zero",
        flagGuidance: "https://sciencebasedtargets.org/sectors/forest-land-and-agriculture",
      },
    },

    aiSustainability: {
      id: "aiSustainability",
      title: "AI and Sustainability (Regulatory Intersection)",
      officialReference: "EU AI Act Recital 27; IEA reports; EU Code of Practice for GPAI",
      status: "Emerging regulatory and voluntary landscape. No standalone binding AI sustainability regulation, but growing integration into existing frameworks.",
      effectiveDate: null,
      scope: "Developers, deployers, and regulators of AI systems, particularly large-scale models and data centre operators",
      keyRequirements: [
        "EU AI Act Recital 27 states that the environmental impact of AI systems should be duly considered, particularly for high-risk AI systems",
        "AI energy consumption: training a single large language model can emit hundreds of tonnes of CO2-equivalent; inference at scale compounds this significantly",
        "Data centre power demand: IEA estimates data centres consume 1-1.5% of global electricity, with AI workloads driving significant growth",
        "Green AI movement: emphasis on compute-efficiency metrics (e.g., FLOPs per unit performance), carbon footprint reporting for model training and inference",
        "EU Code of Practice for General-Purpose AI models may include energy consumption and environmental impact reporting requirements",
        "Voluntary standards emerging: MLCommons, Green Software Foundation, and IEEE standards for sustainable AI",
        "AI for sustainability: using AI to accelerate climate modelling, energy optimisation, biodiversity monitoring, and resource efficiency",
      ],
      enforcement: "No dedicated enforcement mechanism. Environmental considerations may be assessed as part of EU AI Act conformity assessments for high-risk systems. Voluntary reporting and industry self-regulation predominate.",
      urls: {
        euAiAct: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689",
        iea: "https://www.iea.org/energy-system/buildings/data-centres-and-data-transmission-networks",
        greenSoftware: "https://greensoftware.foundation/",
      },
    },
  },
};

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Renders sustainability framework information to markdown.
 *
 * @param {string} [framework] - Framework key or "all". Supported values:
 *   "csrd", "csddd", "euTaxonomy" / "eu-taxonomy" / "taxonomy",
 *   "secClimate" / "sec-climate" / "sec", "issb", "tnfd",
 *   "ghgProtocol" / "ghg-protocol" / "ghg", "sbti",
 *   "aiSustainability" / "ai-sustainability" / "ai", "all".
 *   If omitted or "all", returns all frameworks.
 * @param {string} [topic] - Optional topic filter within a framework.
 *   Supported values: "requirements", "enforcement", "timeline" / "phases",
 *   "adoption", "urls" / "links", "litigation", "scope".
 * @returns {string} Markdown-formatted text.
 */
SUSTAINABILITY.toMarkdown = function toMarkdown(framework, topic) {
  if (!framework || framework.trim() === "" || framework.trim().toLowerCase() === "all") {
    return renderAllFrameworks();
  }

  const key = resolveFrameworkKey(framework.trim());
  if (!key) {
    const available = Object.keys(SUSTAINABILITY.frameworks).join(", ");
    return `No framework found matching "${framework}". Available frameworks: ${available}, or "all" for a complete summary.`;
  }

  const fw = SUSTAINABILITY.frameworks[key];
  if (!topic || topic.trim() === "") {
    return renderFramework(fw);
  }

  return renderFrameworkTopic(fw, topic.trim().toLowerCase());
};

// ---------------------------------------------------------------------------
// Framework key resolution
// ---------------------------------------------------------------------------

const FRAMEWORK_ALIASES = {
  csrd: "csrd",
  csddd: "csddd",
  "eu-taxonomy": "euTaxonomy",
  "eu_taxonomy": "euTaxonomy",
  eutaxonomy: "euTaxonomy",
  taxonomy: "euTaxonomy",
  "sec-climate": "secClimate",
  sec_climate: "secClimate",
  secclimate: "secClimate",
  sec: "secClimate",
  issb: "issb",
  "ifrs-s1": "issb",
  "ifrs-s2": "issb",
  tnfd: "tnfd",
  "ghg-protocol": "ghgProtocol",
  ghg_protocol: "ghgProtocol",
  ghgprotocol: "ghgProtocol",
  ghg: "ghgProtocol",
  sbti: "sbti",
  sbt: "sbti",
  "science-based-targets": "sbti",
  "ai-sustainability": "aiSustainability",
  ai_sustainability: "aiSustainability",
  aisustainability: "aiSustainability",
  ai: "aiSustainability",
  "green-ai": "aiSustainability",
};

function resolveFrameworkKey(input) {
  const normalised = input.toLowerCase().replace(/\s+/g, "-");
  if (FRAMEWORK_ALIASES[normalised]) {
    return FRAMEWORK_ALIASES[normalised];
  }
  // Try direct key match
  if (SUSTAINABILITY.frameworks[input]) {
    return input;
  }
  return null;
}

// ---------------------------------------------------------------------------
// Render helpers
// ---------------------------------------------------------------------------

function renderAllFrameworks() {
  const lines = [
    "# Sustainability Governance Frameworks",
    "",
    "A comprehensive reference covering major sustainability reporting, due diligence, and disclosure frameworks. Accurate as of February 2026.",
    "",
  ];

  const keys = Object.keys(SUSTAINABILITY.frameworks);
  for (let i = 0; i < keys.length; i++) {
    const fw = SUSTAINABILITY.frameworks[keys[i]];
    lines.push(renderFramework(fw));
    if (i < keys.length - 1) {
      lines.push("");
      lines.push("---");
      lines.push("");
    }
  }

  return lines.join("\n");
}

function renderFramework(fw) {
  const lines = [
    `## ${fw.title}`,
    "",
    `**Reference:** ${fw.officialReference}`,
    `**Status:** ${fw.status}`,
  ];

  if (fw.effectiveDate) {
    lines.push(`**Effective date:** ${fw.effectiveDate}`);
  }

  lines.push(`**Scope:** ${fw.scope}`);
  lines.push("");

  // Phases / timeline
  if (fw.phases && fw.phases.length > 0) {
    lines.push("### Implementation Phases");
    lines.push("");
    for (const phase of fw.phases) {
      lines.push(`- **${phase.date}:** ${phase.description}`);
    }
    lines.push("");
  }

  // Key requirements
  if (fw.keyRequirements && fw.keyRequirements.length > 0) {
    lines.push("### Key Requirements");
    lines.push("");
    for (const req of fw.keyRequirements) {
      lines.push(`- ${req}`);
    }
    lines.push("");
  }

  // Adoption (ISSB-specific)
  if (fw.adoption && fw.adoption.length > 0) {
    lines.push("### Jurisdictional Adoption");
    lines.push("");
    for (const entry of fw.adoption) {
      lines.push(`- **${entry.jurisdiction}:** ${entry.status}`);
    }
    lines.push("");
  }

  // Litigation (SEC-specific)
  if (fw.litigation) {
    lines.push("### Litigation Status");
    lines.push("");
    lines.push(fw.litigation.description);
    lines.push("");
    lines.push(`- **Court:** ${fw.litigation.court}`);
    lines.push(`- **Status:** ${fw.litigation.status}`);
    lines.push("");
  }

  // Enforcement
  if (fw.enforcement) {
    lines.push("### Enforcement");
    lines.push("");
    lines.push(fw.enforcement);
    lines.push("");
  }

  // URLs
  if (fw.urls) {
    lines.push("### Resources");
    lines.push("");
    for (const [label, url] of Object.entries(fw.urls)) {
      lines.push(`- [${formatUrlLabel(label)}](${url})`);
    }
  }

  return lines.join("\n");
}

function renderFrameworkTopic(fw, topic) {
  const handlers = {
    requirements: () => renderRequirements(fw),
    "key-requirements": () => renderRequirements(fw),
    enforcement: () => renderEnforcement(fw),
    timeline: () => renderPhases(fw),
    phases: () => renderPhases(fw),
    "implementation": () => renderPhases(fw),
    adoption: () => renderAdoption(fw),
    urls: () => renderUrls(fw),
    links: () => renderUrls(fw),
    resources: () => renderUrls(fw),
    litigation: () => renderLitigation(fw),
    scope: () => renderScope(fw),
  };

  const handler = handlers[topic];
  if (handler) {
    return handler();
  }

  const available = Object.keys(handlers).join(", ");
  return `No topic found matching "${topic}" for ${fw.title}. Available topics: ${available}.`;
}

function renderRequirements(fw) {
  if (!fw.keyRequirements || fw.keyRequirements.length === 0) {
    return `No key requirements listed for ${fw.title}.`;
  }
  const lines = [`## ${fw.title} - Key Requirements`, ""];
  for (const req of fw.keyRequirements) {
    lines.push(`- ${req}`);
  }
  return lines.join("\n");
}

function renderEnforcement(fw) {
  if (!fw.enforcement) {
    return `No enforcement information available for ${fw.title}.`;
  }
  return [`## ${fw.title} - Enforcement`, "", fw.enforcement].join("\n");
}

function renderPhases(fw) {
  if (!fw.phases || fw.phases.length === 0) {
    return `No phased implementation timeline available for ${fw.title}.`;
  }
  const lines = [`## ${fw.title} - Implementation Phases`, ""];
  for (const phase of fw.phases) {
    lines.push(`- **${phase.date}:** ${phase.description}`);
  }
  return lines.join("\n");
}

function renderAdoption(fw) {
  if (!fw.adoption || fw.adoption.length === 0) {
    return `No jurisdictional adoption data available for ${fw.title}.`;
  }
  const lines = [`## ${fw.title} - Jurisdictional Adoption`, ""];
  for (const entry of fw.adoption) {
    lines.push(`- **${entry.jurisdiction}:** ${entry.status}`);
  }
  return lines.join("\n");
}

function renderUrls(fw) {
  if (!fw.urls) {
    return `No resource URLs available for ${fw.title}.`;
  }
  const lines = [`## ${fw.title} - Resources`, ""];
  for (const [label, url] of Object.entries(fw.urls)) {
    lines.push(`- [${formatUrlLabel(label)}](${url})`);
  }
  return lines.join("\n");
}

function renderLitigation(fw) {
  if (!fw.litigation) {
    return `No litigation information available for ${fw.title}.`;
  }
  const lines = [
    `## ${fw.title} - Litigation Status`,
    "",
    fw.litigation.description,
    "",
    `- **Court:** ${fw.litigation.court}`,
    `- **Status:** ${fw.litigation.status}`,
  ];
  return lines.join("\n");
}

function renderScope(fw) {
  return [`## ${fw.title} - Scope`, "", fw.scope].join("\n");
}

function formatUrlLabel(key) {
  const labels = {
    primary: "Primary source",
    esrs: "ESRS Standards (EFRAG)",
    compass: "EU Taxonomy Compass",
    factSheet: "Fact sheet",
    s1: "IFRS S1",
    s2: "IFRS S2",
    guidance: "Additional guidance",
    corporateStandard: "Corporate Standard",
    scope3: "Scope 3 Standard",
    lsar: "Land Sector and Removals Guidance",
    netZeroStandard: "Net-Zero Standard",
    flagGuidance: "FLAG Guidance",
    euAiAct: "EU AI Act",
    iea: "IEA - Data Centres",
    greenSoftware: "Green Software Foundation",
  };
  return labels[key] || key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase()).trim();
}
