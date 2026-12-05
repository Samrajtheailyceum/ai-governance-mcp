/**
 * AI Governance MCP Server v2.0
 * Tool registrations and server creation
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import {
  globalSearch,
  searchEurLex,
  searchFederalRegister,
  fetchRSSUpdates,
  getKeyDocuments,
  fetchDocumentContent,
} from "./fetcher.js";
import { SOURCES } from "./sources.js";
import { sanitizeQuery } from "./lib/validator.js";

// Data imports
import { EU_AI_ACT, toMarkdown as euToMarkdown } from "./data/eu-ai-act.js";
import { US_POLICY } from "./data/us-policy.js";
import { GLOBAL_FRAMEWORKS } from "./data/global-frameworks.js";
import { getComparison } from "./data/comparisons.js";
import { SUSTAINABILITY } from "./data/sustainability.js";
import { REGIONAL } from "./data/regional.js";
import { SECTORS, toMarkdown as sectorToMarkdown } from "./data/sectors.js";

export function createServer() {
  const server = new McpServer({
    name: "ai-governance-mcp",
    version: "2.0.0",
  });

  // ─── Tool 1: Global Search ──────────────────────────────────────
  server.tool(
    "search_ai_governance",
    {
      query: z
        .string()
        .describe(
          "Search query, e.g. 'foundation model requirements', 'AI liability', 'CSRD reporting'"
        ),
      regions: z
        .array(z.enum(["EU", "US", "UK", "Global"]))
        .optional()
        .default(["EU", "US", "UK", "Global"])
        .describe("Regions to search"),
      max_results: z
        .number()
        .int()
        .min(1)
        .max(30)
        .optional()
        .default(10)
        .describe("Maximum results to return"),
    },
    async ({ query, regions, max_results }) => {
      const cleanQuery = sanitizeQuery(query);
      if (!cleanQuery) {
        return {
          content: [
            {
              type: "text",
              text: "Please provide a search query. Examples: 'AI regulation', 'foundation model', 'CSRD sustainability reporting'.",
            },
          ],
        };
      }

      const results = await globalSearch(cleanQuery, {
        maxResults: max_results,
        regions,
      });

      if (results.length === 0) {
        return {
          content: [
            {
              type: "text",
              text: `No results found for "${cleanQuery}". Try broader terms like 'artificial intelligence' or 'AI regulation'.`,
            },
          ],
        };
      }

      const formatted = results
        .map(
          (r, i) =>
            [
              `${i + 1}. **${r.title}**`,
              `   Region: ${r.region} | Source: ${r.source}`,
              r.date ? `   Date: ${r.date}` : null,
              r.type ? `   Type: ${r.type}` : null,
              r.summary ? `   Summary: ${r.summary.slice(0, 200)}...` : null,
              r.url ? `   URL: ${r.url}` : null,
            ]
              .filter(Boolean)
              .join("\n")
        )
        .join("\n\n");

      return {
        content: [
          {
            type: "text",
            text: `## AI Governance Search Results: "${cleanQuery}"\n\nFound ${results.length} results across ${regions.join(", ")}\n\n${formatted}`,
          },
        ],
      };
    }
  );

  // ─── Tool 2: Latest Updates (RSS) ──────────────────────────────
  server.tool(
    "get_latest_ai_governance_updates",
    {
      region: z
        .enum(["all", "EU", "US", "UK", "Global"])
        .optional()
        .default("all")
        .describe("Filter by region"),
      max_items: z
        .number()
        .int()
        .min(1)
        .max(50)
        .optional()
        .default(15)
        .describe("Maximum items to return"),
    },
    async ({ region, max_items }) => {
      const items = await fetchRSSUpdates(region, max_items);

      if (items.length === 0) {
        return {
          content: [
            {
              type: "text",
              text: "Could not fetch live updates right now. RSS feeds may be temporarily unavailable. Try again in a few minutes.",
            },
          ],
        };
      }

      const formatted = items
        .map(
          (item, i) =>
            [
              `${i + 1}. **${item.title}**`,
              `   Source: ${item.source} | Region: ${item.region}`,
              item.date
                ? `   Published: ${new Date(item.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}`
                : null,
              item.summary ? `   ${item.summary.slice(0, 200)}` : null,
              item.url ? `   Link: ${item.url}` : null,
            ]
              .filter(Boolean)
              .join("\n")
        )
        .join("\n\n");

      return {
        content: [
          {
            type: "text",
            text: `## Latest AI Governance Updates — ${region === "all" ? "All Regions" : region}\n\n${formatted}`,
          },
        ],
      };
    }
  );

  // ─── Tool 3: Key Documents by Region ───────────────────────────
  server.tool(
    "get_key_ai_governance_documents",
    {
      region: z
        .enum(["all", "EU", "US", "UK", "Global"])
        .optional()
        .default("all")
        .describe("Filter documents by region"),
    },
    async ({ region }) => {
      const docs = getKeyDocuments(region);

      const byRegion = {};
      docs.forEach((doc) => {
        const r = SOURCES.eurlex.keyDocs.includes(doc)
          ? "EU"
          : SOURCES.govinfo.keyDocs.includes(doc)
            ? "US"
            : (SOURCES.uk.keyDocs || []).includes(doc)
              ? "UK"
              : (SOURCES.sustainability.keyDocs || []).includes(doc)
                ? "Sustainability"
                : "Global / International";
        if (!byRegion[r]) byRegion[r] = [];
        byRegion[r].push(doc);
      });

      let text = `## Key AI Governance Documents\n\n`;

      Object.entries(byRegion).forEach(([r, items]) => {
        text += `### ${r}\n\n`;
        items.forEach((doc) => {
          text += `**${doc.title}**\n`;
          text += `- Type: ${doc.type}\n`;
          text += `- Date: ${doc.date}\n`;
          text += `- Status: ${doc.status}\n`;
          text += `- URL: ${doc.url}\n\n`;
        });
      });

      return { content: [{ type: "text", text }] };
    }
  );

  // ─── Tool 4: EU AI Act ─────────────────────────────────────────
  server.tool(
    "get_eu_ai_act_info",
    {
      topic: z
        .string()
        .optional()
        .describe(
          "Optional specific topic: 'prohibited', 'high-risk', 'gpai', 'transparency', 'penalties', 'timeline', 'governance'"
        ),
    },
    async ({ topic }) => {
      const markdown = euToMarkdown(topic);

      let additionalResults = "";
      if (topic) {
        const results = await searchEurLex(`AI Act ${topic}`, 5);
        if (results.length > 0) {
          additionalResults =
            `\n\n---\n\n### EUR-Lex Search Results: "${topic}"\n\n` +
            results
              .map(
                (r, i) =>
                  `${i + 1}. [${r.title}](${r.url}) — ${r.date || ""}`
              )
              .join("\n");
        }
      }

      return {
        content: [{ type: "text", text: markdown + additionalResults }],
      };
    }
  );

  // ─── Tool 5: US AI Policy ──────────────────────────────────────
  server.tool(
    "get_us_ai_policy",
    {
      topic: z
        .string()
        .optional()
        .describe(
          "Optional topic: 'executive orders', 'nist', 'congress', 'state laws', 'agencies', 'safety'"
        ),
    },
    async ({ topic }) => {
      let markdown;
      if (US_POLICY.toMarkdown) {
        markdown = US_POLICY.toMarkdown(topic);
      } else {
        // Fallback: render full summary
        markdown = `## US AI Policy Landscape\n\n`;
        if (US_POLICY.executiveOrders) {
          markdown += `### Executive Orders\n\n`;
          US_POLICY.executiveOrders.forEach((eo) => {
            markdown += `**${eo.title}** (${eo.date})\n- Status: ${eo.status}\n- ${eo.summary || ""}\n- URL: ${eo.url || ""}\n\n`;
          });
        }
        if (US_POLICY.frameworks) {
          markdown += `### Frameworks & Standards\n\n`;
          US_POLICY.frameworks.forEach((f) => {
            markdown += `**${f.title}** (${f.date})\n- ${f.summary || f.description || ""}\n- URL: ${f.url || ""}\n\n`;
          });
        }
        if (US_POLICY.stateLaws) {
          markdown += `### State-Level AI Laws\n\n`;
          US_POLICY.stateLaws.forEach((s) => {
            markdown += `**${s.title}**\n- Status: ${s.status}\n- ${s.summary || s.description || ""}\n\n`;
          });
        }
        if (US_POLICY.agencies) {
          markdown += `### Federal Agency Guidance\n\n`;
          US_POLICY.agencies.forEach((a) => {
            markdown += `- **${a.name}**: ${a.guidance || a.summary || ""}\n`;
          });
        }
      }

      let additionalResults = "";
      if (topic) {
        const results = await searchFederalRegister(
          `artificial intelligence ${topic}`,
          5
        );
        if (results.length > 0) {
          additionalResults =
            `\n\n---\n\n### Federal Register Results: "${topic}"\n\n` +
            results
              .map(
                (r, i) =>
                  `${i + 1}. **${r.title}**\n   ${r.date} | ${r.type}\n   ${r.url}`
              )
              .join("\n\n");
        }
      }

      return {
        content: [{ type: "text", text: markdown + additionalResults }],
      };
    }
  );

  // ─── Tool 6: Global Frameworks ─────────────────────────────────
  server.tool(
    "get_global_ai_frameworks",
    {
      topic: z
        .string()
        .optional()
        .describe(
          "Optional filter: 'oecd', 'g7', 'un', 'unesco', 'bletchley', 'iso', 'council of europe', 'regional'"
        ),
    },
    async ({ topic }) => {
      let markdown;
      if (GLOBAL_FRAMEWORKS.toMarkdown) {
        markdown = GLOBAL_FRAMEWORKS.toMarkdown(topic);
      } else {
        markdown = JSON.stringify(GLOBAL_FRAMEWORKS, null, 2);
      }
      return { content: [{ type: "text", text: markdown }] };
    }
  );

  // ─── Tool 7: Fetch Document Content ────────────────────────────
  server.tool(
    "fetch_governance_document",
    {
      url: z
        .string()
        .url()
        .describe(
          "URL of the governance document to fetch and extract text from"
        ),
    },
    async ({ url }) => {
      const doc = await fetchDocumentContent(url);

      if (doc.error) {
        return {
          content: [
            {
              type: "text",
              text: `## Document Fetch Failed\n\nURL: ${url}\nError: ${doc.error}`,
            },
          ],
        };
      }

      return {
        content: [
          {
            type: "text",
            text: `## ${doc.title || "Document"}\n\nURL: ${doc.url}\nFetched: ${doc.fetchedAt}\n\n---\n\n${doc.content}`,
          },
        ],
      };
    }
  );

  // ─── Tool 8: Compare AI Governance Frameworks ──────────────────
  server.tool(
    "compare_ai_governance_frameworks",
    {
      topic: z
        .string()
        .describe(
          "Topic to compare: 'foundation models', 'transparency', 'prohibited uses', 'enforcement', 'bias', 'safety', 'liability', 'data governance', 'environmental', 'employment'"
        ),
    },
    async ({ topic }) => {
      const comparison = getComparison(topic);
      if (comparison) {
        return { content: [{ type: "text", text: comparison }] };
      }

      return {
        content: [
          {
            type: "text",
            text: `## "${topic}": Cross-Framework Comparison\n\nNo pre-built comparison available for this topic. Available topics: foundation models, transparency, prohibited uses, enforcement, bias/fairness, safety, liability, data governance, environmental/sustainability, employment.\n\n*Tip: Use \`search_ai_governance\` with query "${topic}" to find specific mentions across databases.*`,
          },
        ],
      };
    }
  );

  // ─── Tool 9: Sustainability Governance (NEW) ───────────────────
  server.tool(
    "get_sustainability_governance",
    {
      framework: z
        .enum([
          "all",
          "csrd",
          "csddd",
          "taxonomy",
          "sec-climate",
          "issb",
          "tnfd",
          "ghg-protocol",
          "sbti",
          "ai-sustainability",
        ])
        .optional()
        .default("all")
        .describe("Specific sustainability framework to query"),
      topic: z
        .string()
        .optional()
        .describe("Optional topic within sustainability governance"),
    },
    async ({ framework, topic }) => {
      let markdown;
      if (SUSTAINABILITY.toMarkdown) {
        markdown = SUSTAINABILITY.toMarkdown(framework, topic);
      } else {
        // Fallback: render available data
        markdown = `## Sustainability Governance Frameworks\n\n`;
        const data =
          framework === "all" ? SUSTAINABILITY : { [framework]: SUSTAINABILITY[framework] };
        for (const [key, val] of Object.entries(data)) {
          if (key === "toMarkdown") continue;
          if (val && typeof val === "object") {
            markdown += `### ${val.title || key}\n`;
            markdown += `- Status: ${val.status || "N/A"}\n`;
            if (val.effectiveDate) markdown += `- Effective: ${val.effectiveDate}\n`;
            if (val.url) markdown += `- URL: ${val.url}\n`;
            if (val.keyRequirements) {
              markdown += `\n**Key Requirements:**\n`;
              val.keyRequirements.forEach((r) => {
                markdown += `- ${typeof r === "string" ? r : r.title || JSON.stringify(r)}\n`;
              });
            }
            markdown += "\n";
          }
        }
      }
      return { content: [{ type: "text", text: markdown }] };
    }
  );

  // ─── Tool 10: Compare Sustainability Frameworks (NEW) ──────────
  server.tool(
    "compare_sustainability_frameworks",
    {
      topic: z
        .string()
        .describe(
          "Topic to compare: 'reporting requirements', 'scope', 'climate', 'nature', 'enforcement', 'timelines'"
        ),
    },
    async ({ topic }) => {
      const topicLower = topic.toLowerCase();

      const comparisons = {
        "reporting requirements": `## Sustainability Reporting: Framework Comparison

| Framework | Scope | What Must Be Reported | Assurance |
|-----------|-------|----------------------|-----------|
| **CSRD (EU)** | Large companies, listed SMEs | Double materiality: financial + impact materiality across ESRS topics | Limited assurance (moving to reasonable) |
| **SEC Climate Rules (US)** | Public companies (phased) | Scope 1 & 2 GHG, climate risks, governance, targets | Large accelerated filers: reasonable assurance (phased) |
| **ISSB S1/S2** | All entities (jurisdictional adoption) | Sustainability risks/opportunities (S1), climate-specific (S2) | Varies by jurisdiction |
| **TNFD** | Voluntary | Nature-related risks, dependencies, impacts, opportunities | Voluntary |
| **GHG Protocol** | Any organisation | Scope 1, 2, 3 emissions inventory | Third-party verification recommended |`,

        scope: `## Sustainability Frameworks: Scope of Application

| Framework | Who's Covered | Thresholds | Effective Dates |
|-----------|---------------|------------|-----------------|
| **CSRD** | EU large companies + listed SMEs + non-EU with EUR 150M EU revenue | Phased: >500 employees (2024), large companies (2025), listed SMEs (2026) | 2024-2028 |
| **CSDDD** | Large EU + non-EU companies | >1000 employees + EUR 450M turnover (from 2029) | 2027-2029 |
| **SEC Climate** | US public companies | Large accelerated filers first | Delayed (litigation) |
| **ISSB** | Varies by jurisdiction | Per local adoption | 2024+ (jurisdictional) |
| **EU Taxonomy** | CSRD-scope companies | Same as CSRD | 2024+ |`,

        climate: `## Climate Disclosure: Framework Comparison

| Framework | GHG Scopes | Climate Risk | Transition Plans | Targets |
|-----------|-----------|-------------|-----------------|---------|
| **CSRD/ESRS E1** | Scope 1, 2, 3 | Physical + transition risks | Required | Science-based targets encouraged |
| **SEC Climate** | Scope 1, 2 only | Material climate risks | If adopted, must disclose | Must disclose if set |
| **ISSB S2** | Scope 1, 2, 3 | Physical + transition | If exists, must disclose | Must disclose |
| **TNFD** | Nature-related (not GHG-specific) | Nature-related risks | Nature transition plans | Biodiversity targets |
| **GHG Protocol** | Scope 1, 2, 3 | N/A (accounting only) | N/A | N/A |
| **SBTi** | Scope 1, 2, 3 | N/A | Required for net-zero | Must be 1.5C-aligned |`,

        nature: `## Nature & Biodiversity: Framework Comparison

| Framework | Nature Scope | Methodology | Mandatory? |
|-----------|-------------|-------------|------------|
| **TNFD** | Nature-related risks, dependencies, impacts | LEAP: Locate, Evaluate, Assess, Prepare | Voluntary |
| **CSRD/ESRS E4** | Biodiversity and ecosystems | Double materiality | Mandatory for CSRD-scope companies |
| **EU Taxonomy** | Biodiversity as 6th environmental objective | Technical Screening Criteria | Mandatory reporting for taxonomy-scope |
| **CSDDD** | Environmental impacts in value chain | Due diligence process | Mandatory (from 2027) |
| **SBTi FLAG** | Forest, Land, Agriculture emissions | Sector-specific pathways | Voluntary (required for relevant sectors setting SBTs) |`,

        enforcement: `## Sustainability Governance: Enforcement Comparison

| Framework | Enforcer | Penalties | Mechanism |
|-----------|---------|-----------|-----------|
| **CSRD** | EU Member State authorities | Varies by member state (financial penalties, public naming) | Audit/assurance requirements |
| **CSDDD** | National supervisory authorities | Fines up to 5% net worldwide turnover; civil liability | Complaints mechanism + supervision |
| **SEC Climate** | SEC | Standard securities law penalties | Filing requirements, SEC review |
| **EU Taxonomy** | National competent authorities | Misleading sustainability claims penalties | Through CSRD reporting obligations |
| **ISSB** | Varies by jurisdiction | Per local securities law | Jurisdictional adoption |`,

        timelines: `## Sustainability Regulation Timelines

| Framework | Key Dates |
|-----------|----------|
| **CSRD** | Jan 2024: Large PIEs >500 emp. Jan 2025: Large companies. Jan 2026: Listed SMEs. Jan 2028: SME opt-out ends. |
| **CSDDD** | Jul 2027: >5000 emp, >1.5B turnover. Jul 2028: >3000 emp, >900M. Jul 2029: >1000 emp, >450M. |
| **EU Taxonomy** | 2024+: Reporting on taxonomy alignment for CSRD-scope companies. |
| **SEC Climate** | Adopted Mar 2024, stayed. Implementation delayed pending litigation. |
| **ISSB S1/S2** | Effective Jan 2024. Jurisdictional adoption ongoing (UK, Australia, Japan, Singapore). |
| **TNFD** | Sept 2023: Final recommendations. 2024+: Early adopter disclosure. |
| **SBTi** | Ongoing: Near-term targets (5-10yr). Net-zero: by 2050. |`,
      };

      // Fuzzy match
      let result = comparisons[topicLower];
      if (!result) {
        for (const key of Object.keys(comparisons)) {
          if (key.includes(topicLower) || topicLower.includes(key)) {
            result = comparisons[key];
            break;
          }
        }
      }

      if (result) {
        return { content: [{ type: "text", text: result }] };
      }

      return {
        content: [
          {
            type: "text",
            text: `## "${topic}": Sustainability Framework Comparison\n\nNo pre-built comparison available. Available topics: reporting requirements, scope, climate, nature, enforcement, timelines.`,
          },
        ],
      };
    }
  );

  // ─── Tool 11: Regional AI Governance (NEW) ─────────────────────
  server.tool(
    "get_regional_ai_governance",
    {
      jurisdiction: z
        .enum([
          "china",
          "uk",
          "singapore",
          "brazil",
          "canada",
          "japan",
          "korea",
          "india",
        ])
        .describe("Jurisdiction to get AI governance details for"),
      topic: z
        .string()
        .optional()
        .describe("Optional specific topic within that jurisdiction"),
    },
    async ({ jurisdiction, topic }) => {
      let markdown;
      if (REGIONAL.toMarkdown) {
        markdown = REGIONAL.toMarkdown(jurisdiction, topic);
      } else {
        const data = REGIONAL[jurisdiction];
        if (data) {
          markdown = `## ${data.name || jurisdiction} — AI Governance\n\n`;
          markdown += `**Approach:** ${data.approach || "N/A"}\n\n`;
          if (data.keyInstruments) {
            markdown += `### Key Instruments\n\n`;
            data.keyInstruments.forEach((i) => {
              markdown += `- **${i.title}** (${i.date || ""}) — ${i.status || ""}\n`;
            });
          }
        } else {
          markdown = `No data available for jurisdiction: ${jurisdiction}`;
        }
      }
      return { content: [{ type: "text", text: markdown }] };
    }
  );

  // ─── Tool 12: Sector-Specific AI Governance (NEW) ──────────────
  server.tool(
    "get_sector_ai_governance",
    {
      sector: z
        .enum([
          "healthcare",
          "finance",
          "employment",
          "education",
          "law-enforcement",
        ])
        .describe("Industry sector"),
    },
    async ({ sector }) => {
      const sectorKey = sector.replace("-", "_");
      let markdown;
      try {
        markdown = sectorToMarkdown(sector) || sectorToMarkdown(sectorKey);
      } catch {
        markdown = null;
      }
      if (!markdown) {
        const data = SECTORS[sector] || SECTORS[sectorKey] || SECTORS[sector.replace("-", "")];
        if (data) {
          markdown = `## ${data.name || sector} — AI Governance\n\n`;
          if (data.regulatoryFrameworks) {
            markdown += `### Regulatory Frameworks\n\n`;
            data.regulatoryFrameworks.forEach((f) => {
              markdown += `**${f.jurisdiction || f.name}**: ${f.description || f.summary || ""}\n\n`;
            });
          }
        } else {
          markdown = `No sector governance data available for: ${sector}`;
        }
      }
      return { content: [{ type: "text", text: markdown }] };
    }
  );

  // ─── Tool 13: Governance Timeline (NEW) ────────────────────────
  server.tool(
    "get_governance_timeline",
    {
      scope: z
        .enum(["all", "ai", "sustainability", "regional"])
        .optional()
        .default("all")
        .describe("Filter timeline by scope"),
    },
    async ({ scope }) => {
      const events = [];

      // AI governance deadlines
      if (scope === "all" || scope === "ai") {
        events.push(
          { date: "2024-08-01", event: "EU AI Act enters into force", region: "EU", category: "AI" },
          { date: "2025-02-02", event: "EU AI Act: Prohibited AI practices apply", region: "EU", category: "AI" },
          { date: "2025-08-02", event: "EU AI Act: GPAI and governance provisions apply", region: "EU", category: "AI" },
          { date: "2026-02-01", event: "Colorado AI Act effective (high-risk AI systems)", region: "US", category: "AI" },
          { date: "2026-08-02", event: "EU AI Act: Most provisions fully applicable", region: "EU", category: "AI" },
          { date: "2027-08-02", event: "EU AI Act: Annex I high-risk systems fully applicable", region: "EU", category: "AI" },
          { date: "2025-01-20", event: "EO 14179: Removing Barriers to American Leadership in AI (revokes EO 14110)", region: "US", category: "AI" },
          { date: "2025-01-01", event: "South Korea AI Basic Act enacted", region: "Korea", category: "AI" },
        );
      }

      // Sustainability deadlines
      if (scope === "all" || scope === "sustainability") {
        events.push(
          { date: "2024-01-01", event: "CSRD: Large PIEs (>500 employees) start reporting", region: "EU", category: "Sustainability" },
          { date: "2024-01-01", event: "ISSB S1 & S2 effective", region: "Global", category: "Sustainability" },
          { date: "2025-01-01", event: "CSRD: Large companies (meeting size criteria) start reporting", region: "EU", category: "Sustainability" },
          { date: "2026-01-01", event: "CSRD: Listed SMEs start reporting (opt-out available to 2028)", region: "EU", category: "Sustainability" },
          { date: "2027-07-01", event: "CSDDD: Applies to companies >5000 emp, >1.5B EUR turnover", region: "EU", category: "Sustainability" },
          { date: "2028-07-01", event: "CSDDD: Applies to companies >3000 emp, >900M EUR turnover", region: "EU", category: "Sustainability" },
          { date: "2029-07-01", event: "CSDDD: Applies to companies >1000 emp, >450M EUR turnover", region: "EU", category: "Sustainability" },
        );
      }

      // Sort chronologically
      events.sort((a, b) => new Date(a.date) - new Date(b.date));

      // Group into past, current year, and upcoming
      const now = new Date();
      const thisYear = now.getFullYear();

      const past = events.filter((e) => new Date(e.date) < now && new Date(e.date).getFullYear() < thisYear);
      const thisYearEvents = events.filter((e) => new Date(e.date).getFullYear() === thisYear);
      const upcoming = events.filter((e) => new Date(e.date).getFullYear() > thisYear);

      let text = `## AI & Sustainability Governance Timeline\n\n`;

      if (thisYearEvents.length > 0) {
        text += `### ${thisYear} (This Year)\n\n`;
        thisYearEvents.forEach((e) => {
          const isPast = new Date(e.date) < now;
          text += `- **${e.date}** ${isPast ? "(PASSED)" : "(UPCOMING)"}: ${e.event} [${e.region}] _${e.category}_\n`;
        });
        text += "\n";
      }

      if (upcoming.length > 0) {
        text += `### Upcoming\n\n`;
        upcoming.forEach((e) => {
          text += `- **${e.date}**: ${e.event} [${e.region}] _${e.category}_\n`;
        });
        text += "\n";
      }

      if (past.length > 0) {
        text += `### Recent Past\n\n`;
        past.slice(-10).forEach((e) => {
          text += `- **${e.date}**: ${e.event} [${e.region}] _${e.category}_\n`;
        });
      }

      return { content: [{ type: "text", text }] };
    }
  );

  // ─── Tool 14: AI Safety Frameworks (NEW) ───────────────────────
  server.tool(
    "get_ai_safety_frameworks",
    {
      topic: z
        .string()
        .optional()
        .describe(
          "Optional topic: 'safety institutes', 'evaluations', 'red teaming', 'frontier models', 'commitments'"
        ),
    },
    async ({ topic }) => {
      const topicLower = (topic || "").toLowerCase();

      let text = `## AI Safety Frameworks & Institutions\n\n`;

      const sections = {
        "safety institutes": `### AI Safety Institutes

**UK AI Safety Institute (AISI)**
- Established: November 2023 (announced at Bletchley Summit)
- Mission: Evaluate advanced AI models for safety before and after deployment
- Key activities: Frontier model evaluations, INSPECT evaluation platform, international partnerships
- URL: https://www.aisi.gov.uk/

**US AI Safety Institute (NIST)**
- Established: February 2024 within NIST
- Mission: Develop guidelines, tools, and benchmarks for AI safety
- Status: Operating under EO 14179 framework (focus shifted to competitiveness)
- URL: https://www.nist.gov/artificial-intelligence/ai-safety-institute

**International Network of AI Safety Institutes**
- Formed at Seoul AI Safety Summit, May 2024
- Members: UK, US, Japan, Singapore, South Korea, Canada, EU, France, Germany, Australia, Kenya
- Purpose: Coordinate frontier AI safety research and evaluations`,

        evaluations: `### AI Safety Evaluations & Benchmarks

**Model Evaluations**
- UK AISI INSPECT framework: Open-source evaluation toolkit for frontier models
- Pre-deployment safety testing: EU AI Act requires for systemic risk GPAI
- Red-teaming: G7 Hiroshima Code recommends adversarial testing

**Key Evaluation Areas**
- Dangerous capabilities (CBRN, cyber offense)
- Propensity to deceive
- Autonomous replication and adaptation
- Social manipulation
- Bias and fairness across demographics

**Voluntary Commitments**
- Seoul Frontier AI Safety Commitments (May 2024): 16 AI companies committed to safety testing
- White House Voluntary Commitments (Jul 2023): 15 companies, safety testing, watermarking, research`,

        "red teaming": `### Red Teaming Requirements

| Framework | Requirement | Who |
|-----------|------------|-----|
| EU AI Act (GPAI systemic risk) | Adversarial testing including red-teaming | Providers of systemic-risk GPAI models |
| G7 Hiroshima Code | Red-teaming and external testing | Voluntary for advanced AI developers |
| NIST AI RMF | Testing as part of "Measure" function | Voluntary for all AI developers |
| UK AISI | Pre-deployment evaluations | Voluntary (by agreement with labs) |
| Seoul Commitments | Assess risks including through red-teaming | 16 signatory companies |`,

        "frontier models": `### Frontier AI Model Governance

**Definition:** Models at or near the cutting edge of capability, potentially posing novel risks

**EU AI Act Approach**
- "Systemic risk" GPAI: models trained with >= 10^25 FLOPs cumulative compute
- Additional obligations: adversarial testing, incident reporting, cybersecurity, energy reporting
- EU AI Office maintains model registry

**UK Approach**
- AI Safety Institute conducts evaluations of frontier models
- Voluntary agreements with major labs for pre-deployment access
- No binding threshold definition

**International**
- Bletchley Declaration: Need to understand frontier AI risks
- Seoul Commitments: 16 companies commit to safety assessments
- Paris AI Action Summit (Feb 2025): Continued international coordination`,

        commitments: `### Voluntary AI Safety Commitments

**White House Voluntary Commitments (Jul 2023)**
- 15 companies (Amazon, Anthropic, Google, Meta, Microsoft, OpenAI, etc.)
- Commitments: safety testing, information sharing, watermarking, bias research, societal risks

**Seoul Frontier AI Safety Commitments (May 2024)**
- 16 companies signed
- Key commitments: risk assessment, threshold policies, transparency, accountability
- Include "responsible scaling" principles

**Bletchley to Paris Summit Process**
- Bletchley (Nov 2023): Declaration on frontier AI risks
- Seoul (May 2024): Safety commitments + International Network of AI Safety Institutes
- Paris (Feb 2025): AI Action Summit, broadening beyond safety to include innovation and governance`,
      };

      if (topicLower && sections[topicLower]) {
        text += sections[topicLower];
      } else {
        // Return all sections
        text += Object.values(sections).join("\n\n---\n\n");
      }

      return { content: [{ type: "text", text }] };
    }
  );

  return server;
}
