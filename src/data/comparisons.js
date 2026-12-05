// Cross-framework comparison tables for AI governance topics.
// Each key maps to a markdown string containing a structured comparison table.
// No external dependencies.

export const COMPARISONS = {
  "foundation models": `## Foundation Models & General-Purpose AI: Cross-Framework Comparison

| Framework | Scope | Key Requirements | Enforcement | Threshold / Trigger |
|---|---|---|---|---|
| **EU AI Act (Title VIII)** | General-purpose AI (GPAI) models, including foundation models | Technical documentation, copyright policy transparency, systemic-risk obligations for high-capability models | EU AI Office; fines up to 15M EUR / 3% global turnover | Systemic-risk classification at >= 10^25 FLOPs cumulative training compute |
| **G7 Hiroshima Code of Conduct** | Foundation model developers (voluntary) | Risk identification & mitigation across AI lifecycle, incident reporting, watermarking/provenance, transparency reports | Voluntary; no binding enforcement mechanism | Self-identified advanced AI systems; no quantitative threshold |
| **United States** | No federal GPAI-specific statute (EO 14110 revoked Feb 2025) | NIST AI 600-1 voluntary guidance on generative AI risk; no mandatory reporting or conformity assessment | No dedicated federal enforcer; voluntary NIST framework | None codified; prior EO dual-use thresholds no longer in effect |
| **China (Generative AI Measures 2023)** | Generative AI services offered to the public in China | Security assessment before launch, content moderation, real-name user registration, training data legality review | Cyberspace Administration of China (CAC); fines, service suspension, criminal referral | Any publicly available generative AI service; algorithm filing required |
| **UK** | No GPAI-specific legislation | Pro-innovation framework delegates to sector regulators; AISI conducts voluntary frontier-model evaluations | Sector regulators (FCA, Ofcom, CMA, etc.); no single AI regulator | No statutory threshold; AISI engagement is voluntary |`,

  "transparency": `## Transparency & Explainability: Cross-Framework Comparison

| Framework | Disclosure Obligations | Labelling / Watermarking | Explainability | Scope |
|---|---|---|---|---|
| **EU AI Act** | Users must be informed they are interacting with AI; GPAI providers must publish model transparency documentation | Synthetic content (deepfakes, AI-generated text/image/audio) must be machine-readably labelled | High-risk systems require sufficient transparency for deployers to interpret output (Art 13) | All AI systems (tiered by risk level) |
| **OECD AI Principles (2019, updated 2024)** | Transparency and explainability listed as a core principle | No binding requirement; recommends meaningful information disclosure | AI actors should enable understanding of AI outcomes | Voluntary; adopted by 46 countries |
| **G7 Hiroshima Code** | Transparency reporting on model capabilities and limitations | Recommends watermarking and provenance mechanisms for AI-generated content | Encourages clear public reporting of risk assessments | Voluntary; targets advanced AI developers |
| **US NIST AI RMF 1.0** | Map function: document intended purpose, known limitations, and deployment context | No federal labelling mandate; voluntary C2PA/watermarking adoption | Govern and Map functions encourage interpretability documentation | Voluntary framework; no legal force |
| **UNESCO Recommendation on AI Ethics (2021)** | Right to know one is interacting with AI; right to explanation of AI decisions affecting rights | Recommends labelling of AI-generated content | Explicit right to meaningful explanation of algorithmic decisions | 194 member states; non-binding |
| **China** | Algorithm registry with CAC; users must be told content is AI-generated | Synthetic content must be labelled; deepfake regulations since 2023 | Algorithm recommendation transparency provisions (Internet Information Service Algorithmic Recommendation Provisions 2022) | All algorithm-based and generative AI services in China |`,

  "prohibited uses": `## Prohibited & Restricted AI Practices: Cross-Framework Comparison

| Framework | Blanket Prohibitions | Biometric Restrictions | Social Scoring | Other Notable Bans |
|---|---|---|---|---|
| **EU AI Act (Art 5)** | Yes; explicit list of unacceptable-risk AI practices | Real-time remote biometric identification in public spaces for law enforcement (limited exceptions for serious crime) | Government social scoring systems that lead to detrimental treatment | Subliminal/manipulative techniques causing harm; exploitation of vulnerabilities; emotion recognition in workplace and education; untargeted scraping for facial recognition databases; predictive policing based solely on profiling |
| **China** | Partial; focused on content and social stability | Facial recognition regulated; not blanket-banned | Government social credit system exists (not prohibited; regulated) | AI must not generate content subverting state power, inciting separatism, spreading fake news, or discriminating against individuals |
| **United States** | No federal blanket prohibitions on AI uses | Patchwork: some state/city bans (e.g., San Francisco, Illinois BIPA) | No federal prohibition | No comprehensive federal AI-use ban; sector-specific restrictions only (e.g., FDA on certain medical AI) |
| **UNESCO Recommendation** | Recommends prohibition of mass surveillance and social scoring | Calls for strict regulation of facial recognition and remote biometric identification | Recommends prohibition of AI-based social scoring by governments | Recommends ban on AI systems that violate human dignity |
| **UK** | No blanket prohibitions in current law | Live facial recognition by police subject to existing human rights law; no specific AI ban | No prohibition; no government social scoring | Context-dependent approach; reliance on existing sector-specific laws |`,

  "enforcement": `## Enforcement Mechanisms: Cross-Framework Comparison

| Jurisdiction | Lead Authority | Maximum Penalties | Mechanism | Timeline |
|---|---|---|---|---|
| **EU** | EU AI Office (cross-border, GPAI); national competent authorities (domestic) | Up to 35M EUR or 7% of global annual turnover (whichever is higher) for prohibited practices; 15M/3% for other violations | Market surveillance, conformity assessments, complaints, whistleblower protections | Phased: prohibited practices enforceable Feb 2025; full enforcement Aug 2026 |
| **United States** | Sector-specific: FTC (consumer), FDA (medical devices), SEC (financial), EEOC (employment) | Varies by sector; FTC fines up to ~$50K per violation per day; FDA enforcement actions; no AI-specific penalty schedule | Existing regulatory authority applied to AI contexts; no unified AI enforcement body | Ongoing; no single effective date |
| **China** | Cyberspace Administration of China (CAC); Ministry of Science and Technology (MOST) | Fines, service suspension, app store removal, criminal referral for serious violations | Pre-launch security assessments, algorithm registry, periodic inspections, user complaint mechanisms | Generative AI Measures effective Aug 2023; algorithm rules effective Mar 2022 |
| **UK** | Sector regulators (FCA, Ofcom, CMA, ICO, EHRC, MHRA); no unified AI regulator | Existing sectoral penalty frameworks apply (e.g., ICO GDPR fines up to 17.5M GBP / 4% turnover) | Regulators apply existing mandates to AI within their sectors; DSIT coordinates principles | Ongoing; AI Regulation Bill under consideration |
| **Brazil** | Proposed national AI authority (PL 2338/2023 under legislative review) | Proposed fines up to 2% of revenue in Brazil (capped at 50M BRL per infraction) | Proposed risk-based system with impact assessments and audit powers | Bill progressing through legislature as of 2025 |
| **South Korea** | AI Committee under the Prime Minister; sector regulators | Existing sectoral penalties; AI Basic Act proposes dedicated sanctions | AI Basic Act (passed Jan 2025) establishes AI Committee for coordination; sector regulators retain enforcement | AI Basic Act effective 2026; phased implementation |`,

  "bias": `## Bias & Fairness: Cross-Framework Comparison

| Framework | Requirements | Auditing | Protected Characteristics | Standards |
|---|---|---|---|---|
| **EU AI Act** | High-risk AI must be tested for bias (Art 10 data governance); training data must be representative; bias monitoring post-deployment | Conformity assessments must address bias for high-risk systems; third-party audit for biometric and critical infrastructure AI | Aligned with EU Charter of Fundamental Rights and anti-discrimination directives (race, gender, disability, age, religion, sexual orientation) | Harmonised standards under development by CEN-CENELEC; references ISO/IEC TR 24027 |
| **US (Federal)** | NIST AI RMF recommends bias testing in Map and Measure functions; no federal AI anti-bias mandate | NYC Local Law 144: mandatory annual bias audits for automated employment decision tools; applies since Jul 2023 | EEOC guidance applies Title VII to AI hiring; protected classes under Civil Rights Act | NIST SP 1270 on AI bias; ISO/IEC TR 24027 referenced; EEOC technical assistance (May 2023) |
| **US (State)** | Colorado AI Act (SB 205, effective 2026): deployers of high-risk AI must assess algorithmic discrimination; Illinois AIPA governs AI in video interviews | Colorado requires impact assessments and public notice for high-risk decisions | State civil rights protections vary; Colorado covers standard protected classes | No unified state standard; references NIST AI RMF |
| **China** | Algorithm recommendation provisions prohibit unreasonable differential treatment; generative AI must not discriminate | No public third-party audit mandate; CAC conducts internal reviews | Broadly prohibits discrimination; less granular than EU/US protected-class frameworks | No published AI fairness standard equivalent; relies on general anti-discrimination law |
| **UK** | Equality Act 2010 applies to AI decisions; ICO guidance on AI fairness | No mandatory AI bias audit; ICO can investigate AI-related discrimination complaints | Nine protected characteristics under Equality Act 2010 | ICO AI auditing framework; references ISO/IEC TR 24027; Alan Turing Institute fairness research |
| **ISO/IEC** | TR 24027:2021 provides guidance on bias in AI systems and data | Framework for identifying, measuring, and mitigating bias; not a certification standard | Technology-neutral; maps to jurisdiction-specific protected classes | ISO/IEC TR 24027:2021 (bias); ISO/IEC 23894 (risk management); ISO/IEC 42001 (AI management system) |`,

  "safety": `## AI Safety: Cross-Framework Comparison

| Framework | Safety Requirements | Evaluation Approach | Institutional Mechanism | Scope |
|---|---|---|---|---|
| **EU AI Act** | High-risk systems: conformity assessment before market placement; GPAI with systemic risk: adversarial testing, incident reporting, cybersecurity measures | Conformity assessment (self or third-party depending on category); GPAI systemic risk evaluation by providers; post-market monitoring | EU AI Office for GPAI; national authorities for high-risk; European AI Board for coordination | All AI systems placed on EU market (tiered by risk) |
| **US** | No comprehensive federal AI safety mandate (post EO 14110 revocation); voluntary commitments from major labs | NIST AI Safety Institute (AISI) conducts voluntary evaluations of frontier models; no mandatory pre-deployment testing | NIST AI Safety Institute (established 2024); no regulatory enforcement power; voluntary engagement | Voluntary; primarily frontier/foundation models |
| **UK** | No statutory AI safety requirements; voluntary framework | AI Safety Institute (AISI) conducts pre-deployment evaluations of frontier models; publishes safety research | UK AISI (established Nov 2023); advisory role; no enforcement power; partners with labs on voluntary basis | Voluntary; frontier models; international cooperation focus |
| **China** | Mandatory security assessment for generative AI before public launch; content safety requirements | CAC-administered security assessment; content filtering and monitoring; algorithm filing | CAC conducts assessments; coordination with MOST and Ministry of Public Security | All generative AI services available in China |
| **G7 Hiroshima Process** | Recommends red-teaming, pre-deployment testing, vulnerability disclosure | Voluntary red-teaming and adversarial testing; post-deployment monitoring encouraged | No institutional mechanism; relies on national implementation and voluntary industry action | Voluntary; advanced AI systems developed by G7-based organizations |`,

  "liability": `## AI Liability: Cross-Framework Comparison

| Jurisdiction | Current Regime | AI-Specific Legislation | Burden of Proof | Key Features |
|---|---|---|---|---|
| **EU** | Product Liability Directive (85/374/EEC) revised 2024 to cover software and AI | AI Liability Directive (AILD) proposed Sep 2022; establishes disclosure and rebuttable presumption of causation for AI harm | AILD: rebuttable presumption of fault if provider violated duty of care; revised PLD: defectiveness presumption for technically complex products | Revised PLD explicitly covers standalone software/AI as a product; AILD applies to non-contractual fault-based claims; right to access evidence from AI providers |
| **United States** | Existing tort law (negligence, strict liability, products liability); Section 230 for platforms | No federal AI-specific liability statute | Standard tort burden: plaintiff must prove duty, breach, causation, damages; strict liability for defective products in some states | Patchwork of state tort law; Section 230 may shield platforms deploying AI; active scholarly and legislative debate |
| **UK** | Common law negligence and product liability (Consumer Protection Act 1987) | No AI-specific liability legislation proposed | Standard common law burden: claimant proves breach of duty and causation on balance of probabilities | CPA 1987 may cover AI as a product component; Law Commission has examined AI liability; no legislative action yet |
| **China** | Tort Liability Code (Civil Code Book VII); Product Quality Law | Generative AI Measures establish provider liability for AI-generated content; providers bear responsibility if content violates law | Provider bears initial responsibility for unlawful AI-generated content; user liability for misuse | Provider must ensure content legality; joint liability possible between provider and user in some scenarios |`,

  "data governance": `## Data Governance for AI: Cross-Framework Comparison

| Jurisdiction | AI-Specific Data Rules | General Data Protection | Training Data Requirements | Cross-Border Considerations |
|---|---|---|---|---|
| **EU** | AI Act Art 10: high-risk AI training data must be relevant, representative, free of errors, and complete; data governance practices required | GDPR applies to all personal data processing including AI; lawful basis required; DPIA mandatory for high-risk processing | High-risk AI: documented data provenance, bias examination, statistical properties; GPAI: training data summary and copyright compliance | GDPR adequacy decisions and SCCs govern transfers; AI Act applies to systems placed on EU market regardless of developer location |
| **United States** | No federal AI data governance statute; NIST AI RMF recommends data quality practices in Map function | No comprehensive federal privacy law; sector-specific (HIPAA, COPPA, FCRA); state laws (CCPA/CPRA, Virginia CDPA, Colorado CPA, etc.) | No federal training data requirements; FTC has enforcement authority against deceptive data practices | No federal cross-border AI data transfer rules; state privacy laws have varying extraterritorial scope |
| **China** | Generative AI Measures: training data must be lawfully obtained; providers must ensure data quality and accuracy | Personal Information Protection Law (PIPL, effective Nov 2021); Data Security Law (DSL, effective Sep 2021) | Training data legality review; content filtering of training data; data labelling requirements | PIPL restricts cross-border personal data transfers; security assessment required for significant data exports; data localization for critical information infrastructure |
| **UK** | No AI-specific data governance legislation; ICO published guidance on AI and data protection (2023) | UK GDPR and Data Protection Act 2018; lawful basis required for AI processing of personal data | ICO guidance recommends data minimisation, purpose limitation, and fairness in AI training data | UK adequacy decision from EU (Jun 2021); own transfer mechanism framework post-Brexit |
| **Singapore** | Model AI Governance Framework recommends data quality and provenance practices | Personal Data Protection Act (PDPA, amended 2021); covers collection, use, and disclosure of personal data | PDPA Advisory Guidelines on AI recommend data quality management and bias detection in training data | PDPA cross-border transfer provisions; ASEAN Model Contractual Clauses for data transfers |`,

  "environmental": `## Environmental Impact & Sustainability: Cross-Framework Comparison

| Framework | AI-Specific Environmental Rules | Reporting Requirements | Energy / Compute Provisions | Status |
|---|---|---|---|---|
| **EU AI Act** | Recital 27 acknowledges environmental impact of AI; encourages energy-efficient development | GPAI model providers must report estimated energy consumption of model training; high-risk system providers should consider resource consumption | GPAI transparency obligations include energy consumption data and known environmental impact of training | In force; energy reporting obligations apply from Aug 2025 for GPAI |
| **EU CSRD** | Not AI-specific but applies to AI activities within scope companies | Companies in scope must report on environmental sustainability including AI-related energy use as part of double materiality assessment | ESRS E1 (climate) requires disclosure of energy consumption which may include AI compute | CSRD reporting phased in from 2024-2026 depending on company size |
| **United States** | No federal AI-specific environmental regulation | No mandatory AI energy or environmental reporting | No federal compute or energy disclosure requirements for AI | No legislation pending as of 2025 |
| **UK** | No AI-specific environmental regulation | No mandatory AI sustainability reporting; general ESG reporting under Streamlined Energy and Carbon Reporting (SECR) | No AI-specific energy disclosure | No AI environmental legislation proposed |
| **China** | Green AI mentioned in policy documents (New Generation AI Development Plan); no binding environmental rules for AI specifically | No mandatory AI-specific environmental reporting | General energy efficiency and carbon neutrality targets apply to data centres | Policy aspiration; no dedicated AI environmental regulation |`,

  "employment": `## AI in Employment: Cross-Framework Comparison

| Jurisdiction | AI-Specific Employment Rules | Scope | Key Obligations | Enforcement |
|---|---|---|---|---|
| **EU AI Act (Annex III)** | High-risk classification for AI in: recruitment and candidate screening, performance monitoring, task allocation, promotion/termination decisions | All AI systems used in employment contexts listed in Annex III, regardless of employer size | Conformity assessment, transparency to employees, human oversight, bias testing, fundamental rights impact assessment (for deployers) | National competent authorities; fines up to 35M EUR / 7% turnover; employees can lodge complaints |
| **US - EEOC Guidance** | Technical assistance on AI and Title VII (May 2023); AI hiring tools must comply with anti-discrimination law | All employers subject to Title VII (15+ employees); covers AI-assisted hiring, promotion, termination | Employers liable for disparate impact from AI tools even if provided by third-party vendor; must validate selection procedures | EEOC enforcement through investigations, conciliation, litigation; compensatory and punitive damages |
| **US - NYC Local Law 144** | Mandatory bias audits for automated employment decision tools (AEDTs) | Employers and employment agencies using AEDTs for hiring or promotion in New York City | Annual third-party bias audit; public posting of audit results; candidate notice 10 business days before use | NYC DCWP enforcement; civil penalties $500-$1,500 per violation per day |
| **US - Illinois AIPA** | Artificial Intelligence Video Interview Act: requires consent and disclosure for AI analysis of video interviews | Employers using AI to analyse video interviews of applicants in Illinois | Written notice to applicants that AI will be used; consent required; destruction of video upon request | Illinois DCEO; private right of action |
| **US - Colorado AI Act** | SB 24-205: deployers of high-risk AI in consequential decisions (including employment) must perform impact assessments | Deployers making consequential decisions using AI, including employment decisions | Algorithmic discrimination impact assessment, risk management policy, public disclosure, notice to individuals | Colorado AG enforcement; effective Feb 2026 |
| **UK** | No AI-specific employment law; ICO employment practices guidance covers AI monitoring | All employers processing employee personal data using AI | Comply with UK GDPR (lawful basis, transparency, DPIA for high-risk); Equality Act applies to AI-driven employment decisions | ICO enforcement for data protection; employment tribunals for discrimination claims |
| **China** | Internet-based algorithm recommendation provisions apply to gig economy task allocation; labor law applies to AI management tools | Platform economy and traditional employers using algorithmic management | Algorithm transparency for gig workers; workers' rights to understand task allocation logic; anti-discrimination provisions | CAC for algorithm compliance; Ministry of Human Resources; labor arbitration and courts |`,
};

/**
 * Fuzzy-match a user query against the available comparison topics.
 * Returns the markdown comparison table string, or null if no match is found.
 *
 * Matching strategy (in priority order):
 *   1. Exact key match (case-insensitive).
 *   2. Key contains the query, or query contains the key.
 *   3. Any word in the query matches any word in a key (minimum 3 characters).
 *
 * @param {string} topic - The topic to search for.
 * @returns {string|null} The comparison markdown or null.
 */
export function getComparison(topic) {
  if (!topic || typeof topic !== "string") return null;

  const normalised = topic.trim().toLowerCase();
  if (!normalised) return null;

  const keys = Object.keys(COMPARISONS);

  // 1. Exact match (case-insensitive).
  for (const key of keys) {
    if (key.toLowerCase() === normalised) {
      return COMPARISONS[key];
    }
  }

  // 2. Substring containment (either direction).
  for (const key of keys) {
    const keyLower = key.toLowerCase();
    if (keyLower.includes(normalised) || normalised.includes(keyLower)) {
      return COMPARISONS[key];
    }
  }

  // 3. Word-level overlap (ignore short filler words).
  const queryWords = normalised
    .split(/[\s,\-_/&]+/)
    .filter((w) => w.length >= 3);

  let bestMatch = null;
  let bestScore = 0;

  for (const key of keys) {
    const keyWords = key
      .toLowerCase()
      .split(/[\s,\-_/&]+/)
      .filter((w) => w.length >= 3);

    let score = 0;
    for (const qw of queryWords) {
      for (const kw of keyWords) {
        if (kw.includes(qw) || qw.includes(kw)) {
          score += 1;
        }
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestMatch = key;
    }
  }

  if (bestScore > 0 && bestMatch) {
    return COMPARISONS[bestMatch];
  }

  return null;
}

