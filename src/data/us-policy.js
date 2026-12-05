/**
 * US AI Policy — structured reference data.
 * Accurate as of February 2026.
 *
 * Usage:
 *   import { US_POLICY } from './us-policy.js';
 *   console.log(US_POLICY.toMarkdown('nist'));
 */

export const US_POLICY = {
  // ── Executive Orders ─────────────────────────────────────────────────
  executiveOrders: [
    {
      id: "EO-14179",
      title: "Removing Barriers to American Leadership in Artificial Intelligence",
      signedDate: "2025-01-20",
      president: "Trump",
      status: "active",
      summary:
        "Revoked Biden-era EO 14110. Emphasises deregulation, private-sector " +
        "innovation, and American AI leadership. Directed federal agencies to " +
        "develop an AI action plan within 180 days. Rescinded prior reporting " +
        "requirements on large-scale AI training runs.",
      revokes: "EO-14110",
    },
    {
      id: "EO-14110",
      title: "Safe, Secure, and Trustworthy Development and Use of Artificial Intelligence",
      signedDate: "2023-10-30",
      president: "Biden",
      status: "revoked",
      revokedDate: "2025-01-20",
      revokedBy: "EO-14179",
      summary:
        "Established safety testing requirements for powerful AI systems, " +
        "directed NIST to develop evaluation standards, and created reporting " +
        "obligations for frontier model developers. Revoked by EO 14179 on " +
        "January 20, 2025.",
    },
  ],

  // ── NIST Frameworks & Initiatives ────────────────────────────────────
  nist: [
    {
      id: "AI-RMF-1.0",
      title: "AI Risk Management Framework (AI RMF 1.0)",
      publishedDate: "2023-01-26",
      status: "active",
      summary:
        "Voluntary framework organised around four core functions: Govern, " +
        "Map, Measure, and Manage. Intended for organisations designing, " +
        "developing, deploying, or using AI systems. Provides a structured " +
        "approach to identifying and mitigating AI risks throughout the " +
        "system lifecycle.",
      coreFunctions: ["Govern", "Map", "Measure", "Manage"],
    },
    {
      id: "AI-600-1",
      title: "Generative AI Profile (AI 600-1)",
      publishedDate: "2024-07-26",
      status: "active",
      summary:
        "Companion resource to the AI RMF that addresses risks unique to " +
        "generative AI, including hallucination, data privacy, intellectual " +
        "property concerns, and harmful content generation. Maps GenAI-specific " +
        "risks to the four AI RMF functions.",
    },
    {
      id: "AISI",
      title: "US AI Safety Institute (AISI)",
      establishedDate: "2024-02-08",
      status: "uncertain",
      summary:
        "Established within NIST under the Biden administration to lead AI " +
        "safety research, evaluations, and standards development. Signed MOUs " +
        "with the UK AISI and other international partners. Future scope and " +
        "funding uncertain under the current administration following the " +
        "revocation of EO 14110.",
    },
  ],

  // ── Congressional Activity (119th Congress) ──────────────────────────
  congress: {
    session: "119th Congress (January 2025 -- )",
    comprehensiveFederalLaw: false,
    summary:
      "No comprehensive federal AI legislation has been enacted. Multiple " +
      "bills have been introduced targeting narrow issue areas. Bipartisan " +
      "interest remains strong but consensus on a broad regulatory framework " +
      "has not been reached.",
    keyAreas: [
      {
        area: "Deepfakes & Synthetic Media",
        description:
          "Bills addressing non-consensual deepfake imagery, election-related " +
          "synthetic media, and disclosure requirements for AI-generated content.",
      },
      {
        area: "AI in Elections",
        description:
          "Proposals to require disclosure of AI-generated campaign materials " +
          "and to prohibit AI-generated impersonation of candidates.",
      },
      {
        area: "Algorithmic Accountability",
        description:
          "Reintroduced bills requiring impact assessments for automated " +
          "decision systems used in housing, employment, credit, and other " +
          "consequential domains.",
      },
      {
        area: "AI & National Security",
        description:
          "Proposals addressing AI export controls, AI talent pipelines, and " +
          "AI adoption within the Department of Defense and intelligence community.",
      },
    ],
  },

  // ── State-Level Laws ─────────────────────────────────────────────────
  stateLaws: [
    {
      state: "Colorado",
      law: "Colorado AI Act (SB 24-205)",
      signedDate: "2024-05-17",
      effectiveDate: "2026-02-01",
      status: "active",
      summary:
        "First comprehensive state-level AI law in the United States. " +
        "Targets developers and deployers of high-risk AI systems. Requires " +
        "impact assessments, risk management policies, consumer notification " +
        "when AI is used in consequential decisions, and disclosure of known " +
        "algorithmic discrimination risks.",
    },
    {
      state: "Utah",
      law: "Utah Artificial Intelligence Policy Act (SB 149)",
      signedDate: "2024-03-13",
      effectiveDate: "2024-05-01",
      status: "active",
      summary:
        "Requires disclosure when a person interacts with generative AI. " +
        "Establishes the Office of AI Policy and creates a regulatory sandbox " +
        "for AI. Prohibits AI-generated representations that a person is a " +
        "licensed professional when they are not.",
    },
    {
      state: "California",
      law: "SB 1047 (Safe and Secure Innovation for Frontier AI Models Act)",
      status: "vetoed",
      vetoDate: "2024-09-29",
      summary:
        "Would have imposed safety requirements on developers of large frontier " +
        "AI models, including kill-switch capabilities and pre-deployment safety " +
        "testing. Vetoed by Governor Newsom, who cited concerns about targeting " +
        "model size rather than actual risk and the potential chilling effect on " +
        "open-source development.",
    },
    {
      state: "Texas",
      law: "Texas Responsible AI Governance Act (TRAIGA, HB 1709)",
      signedDate: "2025-06-01",
      effectiveDate: "2025-09-01",
      status: "active",
      summary:
        "Establishes disclosure and governance requirements for deployers of " +
        "high-risk AI systems. Requires impact assessments and creates the " +
        "Texas AI Council to advise the legislature on AI developments.",
    },
    {
      state: "Illinois",
      law: "Illinois AI Video Interview Act (HB 2557)",
      effectiveDate: "2020-01-01",
      status: "active",
      summary:
        "Requires employers using AI to analyse video interviews to notify " +
        "candidates, explain how the AI works, and obtain consent. One of the " +
        "earliest state-level AI-specific employment laws.",
    },
    {
      state: "New York City",
      law: "NYC Local Law 144 (Automated Employment Decision Tools)",
      effectiveDate: "2023-07-05",
      status: "active",
      summary:
        "Requires employers and employment agencies using automated employment " +
        "decision tools (AEDTs) to conduct annual independent bias audits and " +
        "publish audit results. Candidates must be notified of AEDT use and " +
        "given the option to request an alternative selection process.",
    },
  ],

  // ── Federal Agency Guidance ──────────────────────────────────────────
  agencies: [
    {
      agency: "FTC",
      fullName: "Federal Trade Commission",
      actions: [
        {
          title: "Operation AI Comply",
          date: "2024-09-25",
          description:
            "Enforcement sweep targeting companies making deceptive AI claims " +
            "or using AI in ways that harm consumers. FTC has stated it will " +
            "apply existing Section 5 authority (unfair or deceptive practices) " +
            "to AI-related conduct.",
        },
        {
          title: "AI & Deceptive Practices Guidance",
          description:
            "Ongoing guidance emphasising that existing consumer protection " +
            "law applies to AI-driven products and services, including chatbots, " +
            "AI-generated content, and algorithmic pricing.",
        },
      ],
    },
    {
      agency: "FDA",
      fullName: "Food and Drug Administration",
      actions: [
        {
          title: "AI/ML-Based Software as a Medical Device (SaMD) Framework",
          description:
            "Regulatory framework for AI and machine-learning-enabled medical " +
            "devices. Allows for a predetermined change control plan so that " +
            "certain modifications can be made without requiring new clearance. " +
            "Over 1,000 AI/ML-enabled devices have received FDA authorisation.",
        },
      ],
    },
    {
      agency: "SEC",
      fullName: "Securities and Exchange Commission",
      actions: [
        {
          title: "AI Disclosure Guidance",
          description:
            "Guidance on how public companies should disclose material AI-related " +
            "risks and opportunities. SEC has flagged AI-washing (exaggerating " +
            "AI capabilities to investors) as an enforcement priority.",
        },
      ],
    },
    {
      agency: "DOD",
      fullName: "Department of Defense",
      actions: [
        {
          title: "AI Ethics Principles",
          date: "2020-02-24",
          description:
            "Five ethical principles for AI in defence: Responsible, Equitable, " +
            "Traceable, Reliable, and Governable. Updated by the DOD Responsible " +
            "AI Strategy and Implementation Pathway (2022).",
        },
      ],
    },
    {
      agency: "OMB",
      fullName: "Office of Management and Budget",
      actions: [
        {
          title: "AI Governance Memo M-24-10",
          date: "2024-03-28",
          description:
            "Directs federal agencies to implement concrete AI governance " +
            "safeguards, designate Chief AI Officers, conduct AI use-case " +
            "inventories, and manage risks from AI in government operations. " +
            "Establishes minimum practices for rights-impacting and " +
            "safety-impacting AI.",
        },
      ],
    },
  ],

  // ── AI Safety Landscape ──────────────────────────────────────────────
  safety: {
    domestic: [
      {
        entity: "NIST AI Safety Institute (AISI)",
        status: "uncertain",
        description:
          "Created to lead US AI safety evaluations and red-teaming. Signed " +
          "MOUs with international counterparts. Staffing and mandate face " +
          "uncertainty after the revocation of EO 14110.",
      },
      {
        entity: "NIST AI RMF 1.0",
        status: "active",
        description:
          "The primary voluntary framework for managing AI risks in the US. " +
          "Widely referenced by industry and state-level regulators.",
      },
      {
        entity: "NIST AI 600-1 GenAI Profile",
        status: "active",
        description:
          "Extends the AI RMF to generative AI-specific risks including " +
          "hallucination, CSAM, data privacy, and information integrity.",
      },
    ],
    international: [
      {
        initiative: "G7 Hiroshima AI Process",
        date: "2023-05-19",
        description:
          "International code of conduct for organisations developing advanced " +
          "AI systems. Endorsed voluntary commitments on transparency, safety " +
          "testing, and responsible deployment.",
      },
      {
        initiative: "Bletchley Declaration on AI Safety",
        date: "2023-11-01",
        description:
          "Signed by 28 countries including the US. Acknowledges the potential " +
          "for serious risks from frontier AI and commits signatories to " +
          "international cooperation on AI safety.",
      },
      {
        initiative: "Paris AI Action Summit",
        date: "2025-02-10",
        description:
          "International summit on AI governance. The US and UK declined to " +
          "sign the summit's joint statement on inclusive and sustainable AI " +
          "development, signalling a shift toward a less regulation-focused " +
          "international posture.",
      },
    ],
  },

  // ── toMarkdown() ─────────────────────────────────────────────────────
  /**
   * Return a Markdown summary filtered by topic.
   *
   * @param {string} [topic] - One of: "executive orders", "nist", "congress",
   *   "state laws", "agencies", "safety". Omit or pass undefined for the full
   *   summary across all topics.
   * @returns {string} Markdown-formatted text.
   */
  toMarkdown(topic) {
    const sections = [];

    const normalisedTopic = topic
      ? topic.toLowerCase().replace(/[_-]/g, " ").trim()
      : null;

    // ── Executive Orders ───────────────────────────────────────────────
    if (!normalisedTopic || normalisedTopic === "executive orders") {
      const lines = ["## Executive Orders\n"];
      for (const eo of this.executiveOrders) {
        const statusBadge =
          eo.status === "active" ? "**Active**" : "~~Revoked~~";
        lines.push(`### ${eo.id}: ${eo.title}`);
        lines.push(
          `- **Signed:** ${eo.signedDate} | **President:** ${eo.president} | **Status:** ${statusBadge}`
        );
        if (eo.revokedDate) {
          lines.push(
            `- **Revoked:** ${eo.revokedDate} by ${eo.revokedBy}`
          );
        }
        if (eo.revokes) {
          lines.push(`- **Revokes:** ${eo.revokes}`);
        }
        lines.push(`- ${eo.summary}\n`);
      }
      sections.push(lines.join("\n"));
    }

    // ── NIST ───────────────────────────────────────────────────────────
    if (!normalisedTopic || normalisedTopic === "nist") {
      const lines = ["## NIST Frameworks & Initiatives\n"];
      for (const item of this.nist) {
        const status =
          item.status === "active"
            ? "**Active**"
            : item.status === "uncertain"
              ? "*Uncertain*"
              : item.status;
        lines.push(`### ${item.title}`);
        lines.push(`- **ID:** ${item.id} | **Status:** ${status}`);
        if (item.publishedDate) {
          lines.push(`- **Published:** ${item.publishedDate}`);
        }
        if (item.establishedDate) {
          lines.push(`- **Established:** ${item.establishedDate}`);
        }
        if (item.coreFunctions) {
          lines.push(
            `- **Core Functions:** ${item.coreFunctions.join(", ")}`
          );
        }
        lines.push(`- ${item.summary}\n`);
      }
      sections.push(lines.join("\n"));
    }

    // ── Congress ───────────────────────────────────────────────────────
    if (!normalisedTopic || normalisedTopic === "congress") {
      const c = this.congress;
      const lines = ["## Congressional Activity\n"];
      lines.push(`**Session:** ${c.session}`);
      lines.push(
        `**Comprehensive Federal AI Law:** ${c.comprehensiveFederalLaw ? "Yes" : "No"}\n`
      );
      lines.push(c.summary + "\n");
      lines.push("### Key Legislative Areas\n");
      for (const area of c.keyAreas) {
        lines.push(`- **${area.area}:** ${area.description}`);
      }
      lines.push("");
      sections.push(lines.join("\n"));
    }

    // ── State Laws ─────────────────────────────────────────────────────
    if (!normalisedTopic || normalisedTopic === "state laws") {
      const lines = ["## State-Level AI Laws\n"];
      for (const law of this.stateLaws) {
        const statusLabel =
          law.status === "vetoed" ? "~~Vetoed~~" : `**${law.status}**`;
        lines.push(`### ${law.state}: ${law.law}`);
        lines.push(`- **Status:** ${statusLabel}`);
        if (law.effectiveDate) {
          lines.push(`- **Effective:** ${law.effectiveDate}`);
        }
        if (law.vetoDate) {
          lines.push(`- **Vetoed:** ${law.vetoDate}`);
        }
        lines.push(`- ${law.summary}\n`);
      }
      sections.push(lines.join("\n"));
    }

    // ── Federal Agencies ───────────────────────────────────────────────
    if (!normalisedTopic || normalisedTopic === "agencies") {
      const lines = ["## Federal Agency Guidance\n"];
      for (const ag of this.agencies) {
        lines.push(`### ${ag.agency} (${ag.fullName})\n`);
        for (const action of ag.actions) {
          lines.push(`**${action.title}**`);
          if (action.date) {
            lines.push(`- *Date:* ${action.date}`);
          }
          lines.push(`- ${action.description}\n`);
        }
      }
      sections.push(lines.join("\n"));
    }

    // ── Safety ─────────────────────────────────────────────────────────
    if (!normalisedTopic || normalisedTopic === "safety") {
      const s = this.safety;
      const lines = ["## AI Safety Landscape\n"];

      lines.push("### Domestic\n");
      for (const item of s.domestic) {
        const status =
          item.status === "active"
            ? "**Active**"
            : item.status === "uncertain"
              ? "*Uncertain*"
              : item.status;
        lines.push(`- **${item.entity}** (${status}): ${item.description}`);
      }
      lines.push("");

      lines.push("### International Engagement\n");
      for (const item of s.international) {
        lines.push(
          `- **${item.initiative}** (${item.date}): ${item.description}`
        );
      }
      lines.push("");
      sections.push(lines.join("\n"));
    }

    if (sections.length === 0) {
      return (
        `No data found for topic "${topic}". ` +
        `Valid topics: executive orders, nist, congress, state laws, agencies, safety.`
      );
    }

    const header = normalisedTopic
      ? `# US AI Policy: ${topic}\n`
      : "# US AI Policy Overview\n";

    return header + "\n" + sections.join("\n---\n\n") + "\n";
  },
};

