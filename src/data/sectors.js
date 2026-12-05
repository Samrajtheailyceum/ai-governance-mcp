/**
 * Sector-specific AI governance data covering regulatory frameworks,
 * cross-jurisdictional requirements, and key governance issues.
 */

export const SECTORS = {
  healthcare: {
    name: "Healthcare",
    slug: "healthcare",
    regulatoryFrameworks: [
      {
        jurisdiction: "EU",
        frameworks: [
          {
            name: "EU AI Act — Annex III (High-Risk)",
            description:
              "Medical AI devices classified as high-risk. AI systems intended for use as safety components of medical devices, or AI systems that are themselves medical devices, fall under strict conformity assessment obligations.",
          },
          {
            name: "EU Medical Device Regulation (MDR 2017/745)",
            description:
              "Intersects with the AI Act for software qualifying as a medical device. Manufacturers must satisfy both MDR conformity assessment and AI Act high-risk requirements simultaneously.",
          },
        ],
      },
      {
        jurisdiction: "US",
        frameworks: [
          {
            name: "FDA AI/ML Software as Medical Device (SaMD) Framework",
            description:
              "FDA has authorized 500+ AI/ML-enabled devices. The framework introduces predetermined change control plans allowing manufacturers to describe anticipated modifications and the methodology for implementing them without requiring new submissions for each change.",
          },
        ],
      },
      {
        jurisdiction: "International",
        frameworks: [
          {
            name: "WHO Guidance on AI for Health (2021)",
            description:
              "Six guiding principles: protect autonomy, promote well-being and safety, ensure transparency and explainability, foster responsibility and accountability, ensure inclusiveness and equity, promote responsive and sustainable AI.",
          },
          {
            name: "WHO Ethics and Governance of AI for Health (2021)",
            description:
              "Comprehensive guidance on ethical considerations for AI deployment in healthcare settings, covering data governance, regulatory landscape, and policy recommendations.",
          },
        ],
      },
      {
        jurisdiction: "UK",
        frameworks: [
          {
            name: "MHRA Guidance on AI as a Medical Device",
            description:
              "Medicines and Healthcare products Regulatory Agency guidance on the regulation of AI and machine learning-driven software as medical devices, including classification, conformity assessment, and post-market surveillance.",
          },
        ],
      },
    ],
    crossJurisdictional: [
      "Clinical validation evidence must satisfy both FDA SaMD standards and EU MDR/AI Act requirements when deploying across US and EU markets.",
      "WHO principles serve as a baseline that national regulators reference, creating de facto harmonization of ethical expectations.",
      "Post-market surveillance obligations exist under both FDA and EU MDR/AI Act but differ in reporting timelines and incident definitions.",
      "Software classification as a medical device varies by jurisdiction — what qualifies as SaMD under FDA rules may differ from EU MDR Class IIa/IIb boundaries.",
    ],
    keyIssues: [
      {
        issue: "Clinical Validation",
        description:
          "AI diagnostic and treatment tools require rigorous clinical trials and real-world evidence. Predetermined change control plans must define validation protocols for model updates to ensure continued safety and efficacy.",
      },
      {
        issue: "Algorithmic Bias in Diagnosis",
        description:
          "Training data that underrepresents demographic groups can lead to diagnostic disparities. Dermatology AI trained primarily on lighter skin tones, pulse oximetry algorithms with racial bias, and underrepresentation of rare conditions are documented examples requiring systematic bias testing.",
      },
      {
        issue: "Patient Consent and Data Governance",
        description:
          "Healthcare AI raises distinct consent challenges: patients may not understand how their data trains models, secondary use of clinical data for AI development may exceed original consent scope, and the right to explanation under GDPR intersects with clinical decision-making.",
      },
    ],
  },

  finance: {
    name: "Finance",
    slug: "finance",
    regulatoryFrameworks: [
      {
        jurisdiction: "EU",
        frameworks: [
          {
            name: "EU AI Act — Annex III (High-Risk)",
            description:
              "AI systems used for creditworthiness assessment and insurance pricing are classified as high-risk, requiring conformity assessments, risk management systems, and human oversight mechanisms.",
          },
          {
            name: "ECB Guidance on AI in Banking Supervision",
            description:
              "European Central Bank expectations for supervised institutions using AI, covering model risk management, governance frameworks, and supervisory reporting obligations for AI-driven decisions.",
          },
          {
            name: "EBA Guidelines on AI in Credit Assessment",
            description:
              "European Banking Authority guidelines addressing the use of machine learning models in credit risk assessment, emphasizing interpretability, validation, and non-discrimination.",
          },
        ],
      },
      {
        jurisdiction: "US",
        frameworks: [
          {
            name: "OCC/FDIC/Fed Interagency Guidance on AI in Banking",
            description:
              "Joint guidance from federal banking regulators on the use of AI in banking operations, covering model risk management (SR 11-7), fair lending compliance, and safety and soundness expectations.",
          },
          {
            name: "SEC AI-Washing Enforcement",
            description:
              "Securities and Exchange Commission enforcement actions against firms making misleading claims about their use of AI in investment products and advisory services.",
          },
          {
            name: "CFPB Adverse Action Notice Requirements",
            description:
              "Consumer Financial Protection Bureau requirements that creditors provide specific, accurate reasons when taking adverse actions based on AI/ML models, not generic or opaque explanations.",
          },
        ],
      },
      {
        jurisdiction: "UK",
        frameworks: [
          {
            name: "FCA AI in Financial Services Approach",
            description:
              "Financial Conduct Authority principles-based approach to AI regulation in financial services, focusing on consumer outcomes, market integrity, and competition.",
          },
          {
            name: "Bank of England AI Discussion Papers",
            description:
              "Prudential Regulation Authority and Bank of England exploration of AI risks in financial stability, including systemic risk from correlated AI-driven trading strategies.",
          },
        ],
      },
    ],
    crossJurisdictional: [
      "Credit scoring AI must satisfy both EU AI Act high-risk requirements and US fair lending laws (ECOA, Fair Housing Act) when operating transatlantically.",
      "Explainability requirements differ: CFPB demands specific adverse action reasons, while EU AI Act requires transparency and human oversight — neither accepts black-box credit decisions.",
      "Algorithmic trading oversight spans multiple regimes: MiFID II in the EU, SEC/CFTC in the US, and FCA in the UK, each with distinct testing and kill-switch requirements.",
      "Anti-money laundering AI must comply with both EU AML directives and US Bank Secrecy Act requirements, with differing thresholds and reporting structures.",
    ],
    keyIssues: [
      {
        issue: "Algorithmic Trading",
        description:
          "High-frequency and AI-driven trading strategies raise systemic risk concerns. Regulators require pre-trade risk controls, kill switches, and stress testing of AI models under adverse market conditions.",
      },
      {
        issue: "Credit Scoring Bias",
        description:
          "AI credit models can perpetuate or amplify historical discrimination through proxy variables. Zip codes, purchasing patterns, and social media data can serve as proxies for protected characteristics, requiring ongoing bias testing and disparate impact analysis.",
      },
      {
        issue: "AI-Driven Fraud Detection",
        description:
          "Balancing fraud prevention efficacy against false positive rates that disproportionately affect certain demographics. Frozen accounts and declined transactions based on biased pattern recognition cause material harm.",
      },
      {
        issue: "Explainability",
        description:
          "Financial regulators globally require that AI-driven decisions be explainable to consumers, auditors, and supervisors. Model-agnostic explainability techniques (SHAP, LIME) are increasingly expected as standard practice.",
      },
    ],
  },

  employment: {
    name: "Employment / HR",
    slug: "employment",
    regulatoryFrameworks: [
      {
        jurisdiction: "EU",
        frameworks: [
          {
            name: "EU AI Act — Annex III (High-Risk)",
            description:
              "AI systems used in recruitment, candidate screening, CV sorting, performance evaluation, worker monitoring, and task allocation are all classified as high-risk, triggering full conformity assessment and human oversight requirements.",
          },
        ],
      },
      {
        jurisdiction: "US",
        frameworks: [
          {
            name: "EEOC Guidance on AI and Employment Discrimination",
            description:
              "Equal Employment Opportunity Commission guidance clarifying that employers remain liable for discriminatory outcomes from AI hiring tools under Title VII, ADA, and ADEA, regardless of whether the tool was developed by a third-party vendor.",
          },
          {
            name: "NYC Local Law 144 (Automated Employment Decision Tools)",
            description:
              "Effective July 2023. Requires annual independent bias audits of automated employment decision tools used in New York City. Employers must publish audit results and notify candidates that an AEDT is being used, including information about the data collected.",
          },
          {
            name: "Illinois AI Video Interview Act",
            description:
              "Requires employers using AI to analyze video interviews to notify applicants, explain how the AI works, and obtain consent before the interview. Applicants may request deletion of the video.",
          },
          {
            name: "Colorado AI Act",
            description:
              "Addresses high-risk AI systems in consequential decisions including employment. Requires deployers to implement risk management policies, conduct impact assessments, and notify consumers of AI-driven consequential decisions.",
          },
        ],
      },
      {
        jurisdiction: "UK",
        frameworks: [
          {
            name: "ICO Guidance on AI in Recruitment",
            description:
              "Information Commissioner's Office guidance on data protection requirements for AI-driven recruitment tools, covering lawful basis, data minimization, automated decision-making rights under UK GDPR Article 22, and data protection impact assessments.",
          },
        ],
      },
      {
        jurisdiction: "China",
        frameworks: [
          {
            name: "Algorithm Regulations — Labor and Gig Economy Provisions",
            description:
              "China's algorithm recommendation regulations include provisions addressing labor rights in the gig economy, requiring transparency in task allocation algorithms, fair compensation practices, and protections against excessive algorithmic control of workers.",
          },
        ],
      },
    ],
    crossJurisdictional: [
      "Multinational employers using a single AI hiring platform must satisfy EU AI Act high-risk requirements, US federal anti-discrimination law, and jurisdiction-specific laws like NYC LL144 simultaneously.",
      "Bias audit requirements vary: NYC LL144 mandates annual independent audits, while the EU AI Act requires ongoing conformity assessment — companies should design audit programs that satisfy both.",
      "Worker monitoring AI faces GDPR/UK GDPR constraints on employee surveillance in Europe while US federal law provides comparatively fewer protections, creating compliance asymmetry for global employers.",
      "Vendor liability differs: EEOC holds employers liable for third-party AI tools, while the EU AI Act distributes obligations across providers and deployers based on their roles.",
    ],
    keyIssues: [
      {
        issue: "Resume Screening Bias",
        description:
          "AI resume screening tools can discriminate based on name, educational institution, gaps in employment, and language patterns correlated with protected characteristics. Amazon's discontinued recruiting tool, which penalized resumes containing the word 'women's,' remains a cautionary example.",
      },
      {
        issue: "Workplace Surveillance and Worker Monitoring",
        description:
          "AI-powered keystroke logging, screen monitoring, productivity scoring, and emotional analysis tools raise fundamental questions about worker dignity, proportionality, and the boundary between legitimate management and oppressive surveillance.",
      },
      {
        issue: "Gig Economy Algorithms",
        description:
          "Algorithmic management of gig workers — task allocation, performance rating, deactivation decisions — operates with limited transparency. Workers often cannot understand, contest, or meaningfully appeal algorithmic decisions that directly affect their livelihood.",
      },
    ],
  },

  education: {
    name: "Education",
    slug: "education",
    regulatoryFrameworks: [
      {
        jurisdiction: "EU",
        frameworks: [
          {
            name: "EU AI Act — Annex III (High-Risk)",
            description:
              "AI systems that determine access to educational institutions, evaluate learning outcomes, assess appropriate levels of education, and monitor or detect prohibited behavior during examinations (proctoring) are all classified as high-risk.",
          },
        ],
      },
      {
        jurisdiction: "US",
        frameworks: [
          {
            name: 'Department of Education — "AI and the Future of Teaching and Learning" Report',
            description:
              "Federal report outlining policy recommendations for AI in education, emphasizing the need for human-in-the-loop systems, educator training, and safeguards against algorithmic bias in educational technology.",
          },
          {
            name: "FERPA Considerations for AI in Education",
            description:
              "Family Educational Rights and Privacy Act requirements apply when AI systems process student education records. Schools must ensure that AI vendors qualify under FERPA exceptions or obtain parental consent before sharing student data.",
          },
        ],
      },
      {
        jurisdiction: "International",
        frameworks: [
          {
            name: "UNESCO Beijing Consensus on AI and Education (2019)",
            description:
              "International consensus on planning AI-ready education policies, including recommendations on equity, inclusion, gender equality, quality and integrity of data, and building AI capacity in education systems.",
          },
        ],
      },
    ],
    crossJurisdictional: [
      "EdTech companies operating globally must comply with EU AI Act high-risk obligations for proctoring and assessment AI while simultaneously satisfying FERPA requirements in the US.",
      "Student data privacy frameworks differ significantly: FERPA in the US, GDPR/UK GDPR in Europe, and varying national laws elsewhere — a single platform must navigate all applicable regimes.",
      "UNESCO's Beijing Consensus provides a voluntary international framework that influences national education AI policies, particularly in developing countries adopting AI in education for the first time.",
      "Age-appropriate design codes (e.g., UK Children's Code, California AADC) add another compliance layer for AI systems used by minors in educational settings.",
    ],
    keyIssues: [
      {
        issue: "Proctoring AI Bias",
        description:
          "AI-powered exam proctoring tools have demonstrated bias in facial recognition accuracy across skin tones, flag rates for neurodivergent students, and false positives triggered by shared or non-traditional living spaces. These failures disproportionately harm marginalized students.",
      },
      {
        issue: "Adaptive Learning Systems",
        description:
          "AI-driven personalized learning platforms make consequential decisions about content sequencing, difficulty progression, and learning pathways. Without transparency, students and educators cannot assess whether these systems reinforce or remediate gaps.",
      },
      {
        issue: "Student Data Privacy",
        description:
          "AI systems in education collect granular behavioral, biometric, and performance data from minors. The long-term retention and potential secondary use of this data raises significant concerns about children's privacy rights and data minimization principles.",
      },
      {
        issue: "Academic Integrity",
        description:
          "The rise of generative AI has fundamentally challenged traditional assessment models. AI detection tools produce false positives that disproportionately affect non-native speakers, while institutions struggle to develop assessment approaches that are AI-resilient without being regressive.",
      },
    ],
  },

  lawEnforcement: {
    name: "Law Enforcement",
    slug: "law-enforcement",
    regulatoryFrameworks: [
      {
        jurisdiction: "EU",
        frameworks: [
          {
            name: "EU AI Act — Prohibited Practices",
            description:
              "The AI Act imposes the most stringent restrictions on law enforcement AI. Prohibited: real-time remote biometric identification in publicly accessible spaces (with narrow exceptions for serious crime), social scoring by public authorities, and predictive policing based solely on profiling.",
          },
          {
            name: "EU AI Act — Annex III (High-Risk)",
            description:
              "AI systems used for crime analytics, lie detection (polygraph alternatives), evidence evaluation and assessment, and individual risk assessment for re-offending are classified as high-risk, requiring conformity assessment and human oversight.",
          },
        ],
      },
      {
        jurisdiction: "US",
        frameworks: [
          {
            name: "Federal Landscape (No Comprehensive AI Policing Law)",
            description:
              "No federal law specifically governs AI use in law enforcement. Regulation occurs through a patchwork of constitutional constraints (4th Amendment, 14th Amendment), existing civil rights statutes, and agency-level policies.",
          },
          {
            name: "NIST Face Recognition Testing (FRVT)",
            description:
              "National Institute of Standards and Technology's ongoing evaluation of facial recognition algorithms, documenting significant accuracy disparities across demographic groups — foundational evidence cited in policy debates.",
          },
          {
            name: "City-Level Bans and Restrictions",
            description:
              "San Francisco, Portland (OR), and other cities have enacted bans or moratoriums on government use of facial recognition technology. These represent the strongest US restrictions on law enforcement AI, operating in the absence of federal legislation.",
          },
        ],
      },
      {
        jurisdiction: "UK",
        frameworks: [
          {
            name: "Police Use of Facial Recognition",
            description:
              "UK police forces, notably the Metropolitan Police and South Wales Police, have deployed live facial recognition. The Bridges v South Wales Police (2020) Court of Appeal case found the use unlawful due to insufficient legal framework, inadequate assessment of discriminatory impact, and excessive discretion given to officers.",
          },
          {
            name: "ICO Investigations into Police AI",
            description:
              "Information Commissioner's Office investigations into law enforcement AI, including opinions on live facial recognition, emphasizing the need for data protection impact assessments, necessity and proportionality analysis, and clear legal basis.",
          },
        ],
      },
      {
        jurisdiction: "China",
        frameworks: [
          {
            name: "AI Surveillance and Social Credit Systems",
            description:
              "China deploys extensive AI surveillance infrastructure including facial recognition, gait recognition, and behavioral analysis. Elements of social credit scoring — while fragmented across municipal pilots — represent the most expansive government use of AI for population monitoring globally.",
          },
        ],
      },
    ],
    crossJurisdictional: [
      "The EU AI Act's prohibition on real-time biometric identification in public spaces stands in stark contrast to the US patchwork approach and China's expansive deployment, representing fundamentally different governance philosophies.",
      "Predictive policing tools face prohibition under the EU AI Act (when based solely on profiling) but remain in active use in US and UK jurisdictions, creating divergent standards for multinational AI vendors.",
      "NIST's demographic accuracy findings have influenced global policy debates, with EU regulators, UK courts, and US city councils all citing NIST FRVT data in their regulatory decisions.",
      "The Bridges v South Wales Police ruling has had persuasive influence beyond the UK, informing EU debate on facial recognition and cited in academic analysis of US constitutional constraints.",
    ],
    keyIssues: [
      {
        issue: "Facial Recognition",
        description:
          "AI facial recognition in law enforcement exhibits documented demographic accuracy disparities. NIST testing shows significantly higher false positive rates for Black and Asian faces compared to white faces, and for women compared to men, raising profound equal protection and due process concerns.",
      },
      {
        issue: "Predictive Policing",
        description:
          "AI systems that predict crime locations or identify individuals likely to commit crimes risk encoding and amplifying historical policing biases. Over-policed communities generate more data, which predicts more crime in those communities, creating a feedback loop that entrenches discriminatory patterns.",
      },
      {
        issue: "Algorithmic Sentencing and Risk Assessment",
        description:
          "AI tools used in bail, sentencing, and parole decisions (e.g., COMPAS) have faced criticism for racial bias and lack of transparency. The ProPublica investigation into COMPAS revealed that Black defendants were nearly twice as likely to be incorrectly flagged as high-risk compared to white defendants.",
      },
      {
        issue: "Mass Surveillance",
        description:
          "The combination of AI with ubiquitous cameras, communication monitoring, and data aggregation enables population-scale surveillance. The governance challenge is establishing meaningful boundaries between legitimate public safety use and authoritarian control, a line that different jurisdictions draw in radically different places.",
      },
    ],
  },
};

/**
 * Renders a sector's governance data as formatted Markdown.
 *
 * @param {string} sectorKey - One of: healthcare, finance, employment, education, lawEnforcement
 * @returns {string} Markdown-formatted sector governance overview
 */
export function toMarkdown(sectorKey) {
  const sector = SECTORS[sectorKey];
  if (!sector) {
    const validKeys = Object.keys(SECTORS).join(", ");
    throw new Error(
      `Unknown sector "${sectorKey}". Valid sectors: ${validKeys}`
    );
  }

  const lines = [];

  lines.push(`# ${sector.name} — AI Governance Overview`);
  lines.push("");

  // Regulatory Frameworks
  lines.push("## Key Regulatory Frameworks");
  lines.push("");

  for (const jurisdictionGroup of sector.regulatoryFrameworks) {
    lines.push(`### ${jurisdictionGroup.jurisdiction}`);
    lines.push("");

    for (const framework of jurisdictionGroup.frameworks) {
      lines.push(`**${framework.name}**`);
      lines.push("");
      lines.push(framework.description);
      lines.push("");
    }
  }

  // Cross-Jurisdictional Requirements
  lines.push("## Cross-Jurisdictional Requirements");
  lines.push("");

  for (const requirement of sector.crossJurisdictional) {
    lines.push(`- ${requirement}`);
  }
  lines.push("");

  // Key Governance Issues
  lines.push("## Key Governance Issues");
  lines.push("");

  for (const item of sector.keyIssues) {
    lines.push(`### ${item.issue}`);
    lines.push("");
    lines.push(item.description);
    lines.push("");
  }

  return lines.join("\n");
}

