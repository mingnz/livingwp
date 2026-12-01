---
article: true
article_history: true
article_kind: industry
article_latest: true
article_series: finance
article_summary: >-
  AI in Aotearoa New Zealand finance is moving from pilots into bounded
  production: open banking is scaling, banks are formalising AI-agent controls,
  fraud networks are sharing intelligence, and human-in-the-loop use still
  dominates consequential decisions.
article_updated_at: '2026-12-02T06:57:59+13:00'
article_version: false
description: >-
  AI in Aotearoa New Zealand finance is moving from pilots into bounded
  production: open banking is scaling, banks are formalising AI-agent controls,
  fraud…
permalink: /whitepaper/finance/
title: AI in Finance
---

# AI in Finance in Aotearoa New Zealand: A Living Whitepaper

AI in Aotearoa New Zealand finance is moving from pilots into bounded production: open banking is scaling, banks are formalising AI-agent controls, fraud networks are sharing intelligence, and human-in-the-loop use still dominates consequential decisions.

## Executive Summary

- **Open banking has become a material operating layer.** In October 2026, regulated providers processed more than 27.5 million data-sharing requests and 666,000 payment requests worth over NZ$184 million. Seventeen organisations were accredited, and Kiwibank’s obligation to provide account-information services took effect on 1 December 2026. ([MBIE uptake statistics](https://www.mbie.govt.nz/business-and-employment/business/consumer-data-right/consumer-data-right-in-aotearoa-new-zealand/uptake-of-consumer-data-right)) ([mbie.govt.nz](https://www.mbie.govt.nz/business-and-employment/business/consumer-data-right/consumer-data-right-in-aotearoa-new-zealand/uptake-of-consumer-data-right?utm_source=openai))
- **AI is being embedded in information preparation and workflow management rather than final decision-making.** Westpac’s Akahu-enabled lending workflow categorises income and expenses before a customer submits a personal-loan application, while customers must review the results. ([Westpac and Akahu](https://www.westpac.co.nz/about-us/media/westpac-nz-partners-with-akahu-to-speed-up-lending-applications-for-customers/)) ([westpac.co.nz](https://www.westpac.co.nz/about-us/media/westpac-nz-partners-with-akahu-to-speed-up-lending-applications-for-customers/?utm_source=openai))
- **Banks are beginning to formalise the boundary between customers, software and AI agents.** ASB’s November terms introduced provisions covering automated agents, including AI tools and bots, and allow the bank to refuse instructions or suspend access where unauthorised agents create security or financial-crime risks. ([ASB terms notice](https://www.asb.co.nz/legal/notices.html)) ([asb.co.nz](https://www.asb.co.nz/legal/notices.html))
- **Fraud prevention is becoming more collaborative and behavioural.** ANZ New Zealand, ASB, BNZ and Westpac joined a BioCatch intelligence-sharing network intended to identify fraud and scams through behavioural and device signals. The deployment is vendor-reported, and public evidence of New Zealand-specific performance remains limited. ([BioCatch Trust New Zealand](https://www.biocatch.com/press-release/new-zealand-banks-to-launch-intelligence-sharing-network-to-combat-fraud-and-scams?hs_amp=true)) ([biocatch.com](https://www.biocatch.com/press-release/new-zealand-banks-to-launch-intelligence-sharing-network-to-combat-fraud-and-scams?hs_amp=true))
- **Internal productivity use is becoming more visible.** Kiwibank says it is using AI for call transcription, summarisation and internal operational agents, while retaining human accountability for decisions. These claims are company-reported and do not establish sector-wide scale. ([Kiwibank at AWS Cloud and AI Day](https://www.reseller.co.nz/article/4246077/kiwi-bank-looks-to-ai-to-move-faster-in-battle-with-banking-behemoths.html)) ([reseller.co.nz](https://www.reseller.co.nz/article/4246077/kiwi-bank-looks-to-ai-to-move-faster-in-battle-with-banking-behemoths.html))
- **Insurance is moving from isolated automation toward governed enterprise adoption.** Tower’s latest annual report describes an organisation-wide AI and Copilot foundation, while its future plans include claims triage and next-best-action prompts. The latter are aspirations, not evidence of scaled deployment. ([Tower 2026 Annual Report](https://www.tower.co.nz/wp-content/uploads/2026/11/FY26-Annual-Report-FINAL.pdf)) ([tower.co.nz](https://www.tower.co.nz/wp-content/uploads/2026/11/FY26-Annual-Report-FINAL.pdf#page=24))
- **Regulatory attention is broadening from model risk to resilience and concentration risk.** The RBNZ and FMA now expect regulated entities to understand where AI is used, maintain board-level accountability, prepare for AI-enabled incidents and manage dependence on common cloud and model providers. ([RBNZ and FMA supervisory expectations](https://www.fma.govt.nz/assets/Speeches/Speech-AI-roundtable.pdf)) ([fma.govt.nz](https://www.fma.govt.nz/assets/Speeches/Speech-AI-roundtable.pdf#page=6))
- **The public evidence still does not demonstrate scaled autonomous lending, personalised regulated advice, investment management, claims adjudication or agentic payments.** The dominant model remains AI as copilot, classifier, data-preparation layer or bounded automation, with human accountability retained for higher-consequence decisions.

## What Has Changed Since the Last Update

### Open banking has crossed another scale threshold

MBIE’s October 2026 figures show continued month-on-month growth in regulated open banking:

- More than **27.5 million data-sharing requests** were processed.
- More than **666,000 payment requests** were processed.
- The value of regulated open banking payments exceeded **NZ$184 million**.
- The number of accredited requestors reached **17**, including 13 intermediaries.

Payment requests increased 10.2% from September, payment value increased 11.8%, and data-sharing requests increased 17.4%. The figures confirm that open banking is no longer merely a standards or readiness exercise. It is becoming a live distribution and data-access layer for lending, budgeting, payments and other financial services. ([mbie.govt.nz](https://www.mbie.govt.nz/business-and-employment/business/consumer-data-right/consumer-data-right-in-aotearoa-new-zealand/uptake-of-consumer-data-right?utm_source=openai))

The 1 December 2026 deadline for Kiwibank to provide account-information services has also taken effect. This expands the number of institutions covered by the regulated framework, although the public data does not yet show how quickly Kiwibank services are being adopted or how much activity is linked specifically to AI-enabled products. ([MBIE participant register](https://www.mbie.govt.nz/business-and-employment/business/consumer-data-right/register)) ([mbie.govt.nz](https://www.mbie.govt.nz/business-and-employment/business/consumer-data-right/register?utm_source=openai))

The important distinction remains that open banking is an enabling infrastructure, not direct evidence of AI adoption. It improves access to consented, structured data; institutions and third parties still need to show how that data is used, governed and converted into customer benefit.

### Banks have started writing AI-agent risk into customer terms

ASB’s changes, effective 24 November 2026, introduced specific provisions for “Automated Agents (Non-Humans)” across its personal, business and online banking services. The provisions cover authorisation, security, responsibility and acceptable use. ASB also added a definition covering software, bots and AI-based tools that access or interact with accounts. ([asb.co.nz](https://www.asb.co.nz/legal/notices.html))

This is a significant change in posture. Banks are not yet generally granting unrestricted authority to customer-controlled agents, but they are preparing for software to access financial services in ways that differ from ordinary human interaction.

ASB’s terms also clarify that the bank may refuse a payment or suspend an account where unauthorised agent use may compromise systems, data or services. That approach places the immediate emphasis on security and liability rather than convenience. It also illustrates why agentic finance requires more than an API: institutions need clear rules about authority, authentication, reversibility, customer responsibility and dispute resolution.

### Fraud controls are becoming networked

On 18 November, ANZ New Zealand, ASB, BNZ and Westpac joined BioCatch Trust New Zealand, a real-time intelligence-sharing network based on behavioural and device signals. BioCatch says the system assesses indicators such as interaction behaviour, device characteristics and possible AI-agent use to identify fraud, scams and coercion. ([BioCatch announcement](https://www.biocatch.com/press-release/new-zealand-banks-to-launch-intelligence-sharing-network-to-combat-fraud-and-scams?hs_amp=true)) ([biocatch.com](https://www.biocatch.com/press-release/new-zealand-banks-to-launch-intelligence-sharing-network-to-combat-fraud-and-scams?hs_amp=true))

This is best understood as a fraud-control deployment rather than a customer-facing generative-AI service. Its importance lies in the pooling of signals across institutions. A scam pattern detected at one bank may become useful to others before the same technique spreads more widely.

The evidence should nevertheless be treated cautiously. The announcement is from the vendor, and the performance figures cited in it mainly relate to BioCatch’s Australian network rather than independently validated New Zealand outcomes. Public information does not yet show false-positive rates, customer remediation, the number of New Zealand transactions assessed or the effect on fraud losses.

### Kiwibank has disclosed more concrete internal use

Kiwibank chief executive Steve Jurkovich said in November that the bank is using AI for call transcription and summarisation, internal operational agents and information retrieval. He described the bank’s approach as focused on removing repetitive work and surfacing relevant information so staff can apply human judgement. ([Reseller News report](https://www.reseller.co.nz/article/4246077/kiwi-bank-looks-to-ai-to-move-faster-in-battle-with-banking-behemoths.html)) ([reseller.co.nz](https://www.reseller.co.nz/article/4246077/kiwi-bank-looks-to-ai-to-move-faster-in-battle-with-banking-behemoths.html))

The disclosure is useful because it separates current use from future ambition. Kiwibank is exploring customisable products and broader process changes, but the use cases described as operating today are principally internal productivity and service support.

The bank also explicitly linked AI adoption to human accountability and responsible use. That is consistent with the broader New Zealand pattern: institutions are willing to deploy AI where it improves staff capacity, but remain cautious about allowing models to act independently in high-consequence decisions.

### The insurance sector is publishing a more mature technology narrative

Tower’s FY26 annual report describes a governed AI and Power Platform foundation, Microsoft Copilot capabilities across the organisation, more than 30 staff enablement sessions and GitHub Copilot for engineering teams. The report says these tools are being implemented with security and governance controls. ([tower.co.nz](https://www.tower.co.nz/wp-content/uploads/2026/11/FY26-Annual-Report-FINAL.pdf#page=19))

Tower also says it intends to move AI from “adoption to advantage”, including claims triage and next-best-action prompts in its contact centre. Its annual report frames these as forward plans rather than completed deployments. The distinction matters: production contact-centre support and developer assistance are evidenced; house-wide claims automation and next-best-action systems remain part of the company’s stated direction. ([tower.co.nz](https://www.tower.co.nz/wp-content/uploads/2026/11/FY26-Annual-Report-FINAL.pdf#page=24))

### Regulators have extended the conversation from AI use to system resilience

The RBNZ’s November Financial Stability Report identifies AI-company valuations as a potential global financial-stability risk and notes that technology, AI, open banking and new digital providers could accelerate changes in New Zealand banking. It also records closer trans-Tasman regulatory cooperation on third-party providers, digital innovation and systemic cyber risk. ([RBNZ Financial Stability Report](https://www.rbnz.govt.nz/financial-stability/financial-stability-report/financial-stability-reports/2026/nov/financial-stability-report-november-2026)) ([rbnz.govt.nz](https://www.rbnz.govt.nz/financial-stability/financial-stability-report/financial-stability-reports/2026/nov/financial-stability-report-november-2026))

The practical regulatory development is not a new AI statute. It is a widening expectation that boards and senior managers should know where AI is deployed, understand dependencies and be able to operate if a model, cloud service or critical supplier fails.

## Current State of AI Adoption

| Use case | Current position | Assessment |
|---|---|---|
| Contact-centre assistance | Transcription, summarisation, routing and frontline guidance are operating across banking and insurance | Most established production pattern |
| Internal knowledge and workflow agents | Kiwibank and other institutions report internal agents and search tools | Expanding, but performance metrics are rarely published |
| Lending data preparation | Westpac uses automated categorisation in personal-loan applications | Live, customer-reviewed and not autonomous credit decisioning |
| Open banking | Rapid growth in regulated payment and data-sharing requests | Operating infrastructure for future AI services |
| Fraud and scam detection | Behavioural analytics and cross-bank intelligence-sharing are expanding | Strategic priority; public outcome data remains thin |
| Financial advice | Advisers and firms are using AI-enabled tools; FMA review remains incomplete | Adoption is ahead of published governance evidence |
| Digital and hybrid advice | Banks and providers are exploring scaled advice journeys | Regulated advice requires suitability, scope, records and escalation |
| Investment discovery | AI-enabled search and information tools are available | Customer-facing but generally positioned as information, not advice |
| Portfolio access by AI agents | Sharesies read-only MCP access remains in development | Early access, permissioned and not autonomous trading |
| Insurance claims | Narrow straight-through and workflow automation are operating | Expansion is likely, but scale and exception data are limited |
| Insurance enterprise productivity | Copilot, claims summaries, document handling and staff guidance are expanding | More evidence of capability-building than of autonomous decisions |
| Autonomous lending or advice | No strong public evidence of scaled local deployment | Limited disclosure and high conduct risk |
| Agentic payments | Demonstrations, standards work and terms changes are progressing | Not mainstream customer banking |

### Customer service and internal productivity remain the centre of gravity

The strongest evidence continues to come from systems that support employees rather than replace them.

These include:

- Summarising calls and customer histories.
- Transcribing voice interactions.
- Retrieving product and policy information.
- Categorising requests and directing them to staff.
- Drafting or structuring internal documentation.
- Supporting developers and operational teams.
- Monitoring interactions for potential complaints or vulnerability.

The Kiwibank disclosure is representative of this pattern. AI is being used to reduce repetitive work and improve access to information, while staff retain responsibility for decisions and customer interactions. ([reseller.co.nz](https://www.reseller.co.nz/article/4246077/kiwi-bank-looks-to-ai-to-move-faster-in-battle-with-banking-behemoths.html))

The public evidence remains weighted toward productivity claims. Institutions report faster processing, reduced handling time or increased staff capacity, but rarely publish independent measures of accuracy, customer satisfaction, repeat contacts, accessibility or outcomes for vulnerable customers.

### Lending is moving closer to consequential workflows

Westpac’s partnership with Akahu remains one of the clearest local examples of AI- or automation-enabled finance approaching a consequential decision. Transaction data from Westpac and other providers can be combined and categorised into income and expense groups during a personal-loan application. Customers must review and amend the information before submission. ([westpac.co.nz](https://www.westpac.co.nz/about-us/media/westpac-nz-partners-with-akahu-to-speed-up-lending-applications-for-customers/?utm_source=openai))

The deployment is not autonomous lending. It does not remove lending criteria, eligibility checks or the bank’s responsibility for the application. Its significance is that automated classification now shapes the information presented in a credit workflow.

That creates a different kind of risk from a fully automated approval model. A system can influence an outcome through misclassification, omission or misleading summaries even when a human makes the final decision. Customer review therefore matters, but it is not a complete control unless customers can understand what has been categorised, correct errors easily and see the consequences of those corrections.

The next evidence threshold is not whether more lenders announce similar tools. It is whether institutions publish data on:

- Customer correction rates.
- Time saved per application.
- Application abandonment.
- Misclassification and exception rates.
- Effects on approval outcomes.
- Remediation where automated categorisation was wrong.
- Performance across different customer groups.

### Advice adoption is still ahead of formal evidence

The FMA’s thematic review of AI in financial advice remains exploratory and fact-finding. Its survey work covers governance, oversight, suitability, record-keeping and consumer outcomes, but the FMA had not published findings by 2 December 2026. ([FMA thematic review](https://www.fma.govt.nz/library/reports-and-papers/thematic-review-ai-in-financial-advice/)) ([fma.govt.nz](https://www.fma.govt.nz/library/reports-and-papers/thematic-review-ai-in-financial-advice/))

The FMA’s earlier access-to-advice review found examples of AI agents, compliance-checking tools, client-analysis dashboards, records-of-advice tools and financial-wellbeing applications. It also found that the predominant pattern was AI enabling advisers rather than replacing them. Some examples of advice delivered purely through AI existed, but were not presented as the sector norm. ([FMA access-to-advice review](https://www.fma.govt.nz/assets/Reports/Access-to-advice-Financial-advice-sector-challenges-and-opportunities.pdf)) ([fma.govt.nz](https://www.fma.govt.nz/assets/Reports/Access-to-advice-Financial-advice-sector-challenges-and-opportunities.pdf#page=17))

A November FMA case study on advice given by banks adds to the regulatory context. It describes scaled advice journeys using suitability assessments grouped around common consumer circumstances, including journeys for people in financial difficulty or with low financial literacy. It also includes scripts, training, escalation pathways and referrals for more complex needs. The case study is illustrative, not evidence that a named bank has deployed an AI advice system. ([FMA case study: Advice given by banks](https://www.fma.govt.nz/assets/Research/Case-study-Advice-given-by-banks.pdf)) ([fma.govt.nz](https://www.fma.govt.nz/assets/Research/Case-study-Advice-given-by-banks.pdf#page=1))

The practical issue for advice providers is therefore not whether AI can draft a recommendation or summarise a client file. It is whether the provider can demonstrate:

- Appropriate scope and suitability.
- Client understanding.
- Human review where required.
- Accurate and complete records.
- Clear responsibility for errors.
- Controls around confidential information and model providers.
- Escalation when a client’s circumstances fall outside the tool’s design.

### Fraud and scams are the most strategically urgent use case

AI is being adopted defensively as the threat environment becomes more automated. The NCSC’s 2026 Cyber Threat Report says frontier AI is increasing the speed and scale of vulnerability discovery, reconnaissance, brute-force activity, phishing and deepfake creation. ([ncsc.govt.nz](https://www.ncsc.govt.nz/insights-and-research/cyber-threat-reports/cyber-threat-report-2026/))

The NCSC’s third-quarter 2026 data provides a relevant operating signal. It recorded 1,694 incident reports between July and September, the highest quarterly total in two years, with reported direct financial losses of NZ$5.9 million. The agency specifically linked frontier AI to faster exploitation and more scalable targeting. ([NCSC Q3 Cyber Security Insights](https://www.ncsc.govt.nz/news/cyber-security-incidents-hit-highest-level-in-two-years-and-financial-losses-surge/)) ([ncsc.govt.nz](https://www.ncsc.govt.nz/news/cyber-security-incidents-hit-highest-level-in-two-years-and-financial-losses-surge/))

Financial institutions are responding with behavioural analytics, device intelligence, dynamic authentication and cross-bank information sharing. These systems are more likely to operate continuously in the background than to present themselves as visible AI products.

The evidence gap is substantial. Public disclosures rarely include false-positive rates, blocked legitimate payments, customer appeal pathways or outcomes for people who are coerced into authorising a transaction. As banks use more automated intervention, customer protection will depend on both detection quality and the quality of the recovery process when the system is wrong.

### Insurance adoption is broadening, but claims automation remains bounded

Tower’s earlier disclosure of a fully automated motor claim remains an important local example of straight-through processing. Its latest annual report suggests a broader next phase involving AI foundations, claims triage and contact-centre prompts. The report does not yet establish that these future capabilities are operating at scale across complex claims. ([tower.co.nz](https://www.tower.co.nz/wp-content/uploads/2026/11/FY26-Annual-Report-FINAL.pdf#page=24))

A KPMG New Zealand case study describes an unnamed financial-services client using a composite AI fraud-detection model in claims. KPMG reports a 300% improvement in fraud-detection rate and three times as many yearly customer claims identified during the pilot. Because the client is unnamed and the results are consultancy-reported, the figures should be treated as directional rather than independently verified sector benchmarks. ([KPMG insurance AI report](https://kpmg.com/nz/en/insights/financial-services/advancing-ai-across-insurance.html)) ([kpmg.com](https://kpmg.com/nz/en/insights/financial-services/advancing-ai-across-insurance.html))

The broader international insurance evidence points in the same direction: investment is concentrated in operational efficiency, content generation and routine tasks, while fewer organisations are redesigning claims end to end. A KPMG survey reported by *Insurance Business* found that only 3% of respondents were functionally redesigning claims management, and that New Zealand was not separately reported. ([Insurance Business analysis](https://www.insurancebusinessmag.com/nz/news/technology/kpmg-ai-survey-gives-nz-brokers-questions-to-put-to-insurers-593525.aspx)) ([insurancebusinessmag.com](https://www.insurancebusinessmag.com/nz/news/technology/kpmg-ai-survey-gives-nz-brokers-questions-to-put-to-insurers-593525.aspx))

For New Zealand insurers, this suggests that the near-term competitive advantage is more likely to come from faster triage, better document handling and stronger fraud detection than from fully autonomous claims decisions.

## Governance, Policy and Regulation

### The regulatory model remains principles-based

New Zealand’s financial-sector approach continues to rely mainly on existing conduct, prudential, privacy, outsourcing, cyber, operational-resilience and record-keeping obligations. The FMA’s AI work is intended to clarify how those obligations apply in practice; it is not a standalone AI-finance licensing regime. ([fma.govt.nz](https://www.fma.govt.nz/library/reports-and-papers/thematic-review-ai-in-financial-advice/))

This gives institutions flexibility to experiment, but it also means that firms cannot treat AI as a separate compliance category. The relevant obligations depend on what the system does:

- A transcription tool creates privacy, accuracy and record-keeping issues.
- A lending categorisation tool affects the information used in a credit decision.
- An adviser copilot raises suitability, supervision and professional-accountability questions.
- A payment agent raises authority, authentication, fraud and liability questions.
- A claims model raises fairness, explainability, remediation and conduct questions.

### RBNZ and FMA expectations now cover frontier-AI risk

The 15 October supervisory statement from the RBNZ and FMA identifies three connected risk areas:

1. Increased cyber risk.
2. Governance and oversight challenges.
3. Third-party and concentration risk.

The regulators expect boards and senior management to maintain visibility of material AI uses and dependencies, set risk appetite, allocate accountability and prepare for incidents involving model failure, AI-enabled attacks or supplier disruption. ([fma.govt.nz](https://www.fma.govt.nz/assets/Speeches/Speech-AI-roundtable.pdf#page=6))

The statement is important because it shifts the discussion beyond model accuracy. A model can be accurate in testing and still create unacceptable risk if:

- It is connected to too many systems.
- It cannot be disabled safely.
- A supplier changes its behaviour or pricing.
- Several institutions depend on the same provider.
- Staff cannot reconstruct how an output influenced an action.
- The organisation has no manual fallback.

### Third-party concentration is becoming a board issue

Financial institutions increasingly rely on a small number of cloud, model, data and software providers. The RBNZ and FMA have explicitly warned that a disruption, model failure or cyber incident at a common provider could affect several institutions simultaneously. Accountability remains with the regulated entity even where the technology is supplied externally. ([fma.govt.nz](https://www.fma.govt.nz/assets/Speeches/Speech-AI-roundtable.pdf#page=6))

Minimum governance questions now include:

- Which systems use AI, and for what purpose?
- Which models and providers are involved?
- What customer or confidential data leaves the institution?
- How are model and prompt changes controlled?
- What testing is performed after a provider update?
- Can the institution switch providers or operate manually?
- How are incidents reported and customers remediated?
- What contractual rights exist around audit, notification and data use?

### Agentic finance is forcing clearer rules around authority

ASB’s automated-agent terms show that the industry is beginning to define AI agents as a distinct operational category. The issue is not simply whether an agent can log in. It is whether the customer, bank and agent have a shared understanding of what the agent is authorised to do.

A robust agentic model will need:

- Explicit and limited permissions.
- Strong customer authentication.
- Transaction and action limits.
- Clear records of consent.
- Real-time visibility of agent activity.
- Rapid revocation.
- Human escalation.
- Dispute and reimbursement rules.
- Protection against prompt injection and credential theft.

The current New Zealand direction is controlled access rather than unrestricted delegation. That is visible in ASB’s terms, Sharesies’ proposed read-only portfolio connection and the payment-industry focus on identity and authentication.

### Cyber preparedness is now inseparable from AI governance

The NCSC’s 2026 Cyber Threat Report says leaders should assume that AI-enabled threats are already changing the cyber environment. It recommends strengthening basic controls, protecting sensitive information used with AI tools and preparing for faster vulnerability discovery and exploitation. ([ncsc.govt.nz](https://www.ncsc.govt.nz/insights-and-research/cyber-threat-reports/cyber-threat-report-2026/))

For finance, this means AI governance cannot sit only with innovation or data teams. It must connect to identity management, software supply chains, incident response, fraud controls, outsourcing and operational continuity.

## Case Studies

### Westpac and Akahu: automated data preparation for lending

Westpac’s personal-loan application now combines transaction data from Westpac and other uploaded statements, automatically categorises income and expenses, and presents the results for customer review.

**Assessment:** This is strong evidence of live workflow automation near a consequential financial decision, but not autonomous credit decisioning. The customer can correct the categories, while lending criteria and bank responsibility remain in place. The key unresolved issue is whether the system improves speed without introducing exclusion, misclassification or remediation problems. ([Westpac and Akahu](https://www.westpac.co.nz/about-us/media/westpac-nz-partners-with-akahu-to-speed-up-lending-applications-for-customers/)) ([westpac.co.nz](https://www.westpac.co.nz/about-us/media/westpac-nz-partners-with-akahu-to-speed-up-lending-applications-for-customers/?utm_source=openai))

### Kiwibank: internal agents and human-centred productivity

Kiwibank reports current use of call transcription, summarisation and internal agents to help operational teams retrieve information and reduce repetitive work. Its chief executive describes AI as a business capability rather than simply a technology project, while emphasising that people remain accountable for decisions.

**Assessment:** The case demonstrates that a smaller domestic bank can use AI as a competitive productivity layer without presenting it as autonomous banking. The limitation is measurement: Kiwibank has described qualitative and strategic benefits but has not publicly disclosed detailed accuracy, cost or workforce metrics. ([Reseller News](https://www.reseller.co.nz/article/4246077/kiwi-bank-looks-to-ai-to-move-faster-in-battle-with-banking-behemoths.html)) ([reseller.co.nz](https://www.reseller.co.nz/article/4246077/kiwi-bank-looks-to-ai-to-move-faster-in-battle-with-banking-behemoths.html))

### Four major banks and BioCatch: shared behavioural intelligence

ANZ New Zealand, ASB, BNZ and Westpac joined the BioCatch Trust New Zealand network in November 2026. The system is intended to use behavioural and device signals to identify fraud, scams and possible coercion across digital banking sessions.

**Assessment:** This is one of the more important recent developments because it treats fraud as an ecosystem problem rather than a bank-by-bank problem. However, the announcement is vendor-reported. It does not yet provide independent evidence of New Zealand fraud losses avoided, customer harm reduced or false positives generated. ([BioCatch Trust New Zealand](https://www.biocatch.com/press-release/new-zealand-banks-to-launch-intelligence-sharing-network-to-combat-fraud-and-scams?hs_amp=true)) ([biocatch.com](https://www.biocatch.com/press-release/new-zealand-banks-to-launch-intelligence-sharing-network-to-combat-fraud-and-scams?hs_amp=true))

### Tower: from AI-enabled service to governed enterprise capability

Tower’s annual report describes an organisation-wide AI foundation, Microsoft Copilot adoption, staff enablement and GitHub Copilot for software development. It also identifies future uses in claims triage and contact-centre recommendations.

**Assessment:** Tower provides a useful example of the transition from a single customer-service deployment to broader enterprise capability-building. The report is strongest evidence for internal enablement and governance. The claims and next-best-action ambitions should not yet be treated as scaled autonomous decision-making. ([Tower 2026 Annual Report](https://www.tower.co.nz/wp-content/uploads/2026/11/FY26-Annual-Report-FINAL.pdf)) ([tower.co.nz](https://www.tower.co.nz/wp-content/uploads/2026/11/FY26-Annual-Report-FINAL.pdf#page=24))

### NZHL: generative AI for adviser preparation

A Deloitte and Snowflake case study says New Zealand Home Loans reduced preparation time for annual client reviews by 80% using generative AI and a governed data foundation. The process supports advisers who assess customers’ financial positions and update plans. ([Deloitte NZHL case study](https://www.deloitte.com/nz/en/services/consulting/perspectives/nzhl-adviser-productivity-generative-ai.html)) ([deloitte.com](https://www.deloitte.com/nz/en/services/consulting/perspectives/nzhl-adviser-productivity-generative-ai.html))

**Assessment:** This is a good example of AI supporting regulated or advice-adjacent professional work rather than replacing the adviser. The result is vendor- and organisation-reported, and the public case study provides limited information about error rates, review controls or customer outcomes. It should therefore be treated as evidence of deployment and workflow redesign, not independently validated evidence of better advice.

## Trends

### 1. The next layer of adoption is decision preparation

The most material shift is occurring before the final decision:

- Categorising income and expenses before a loan application.
- Summarising customer conversations before staff action.
- Preparing client information before adviser review.
- Flagging possible fraud or vulnerability.
- Assembling claims information before an adjuster intervenes.
- Retrieving policies and procedures for frontline staff.

This is commercially attractive because it offers efficiency while preserving a human decision point. It also creates a less visible risk: inaccurate preparation can influence a human decision without appearing to be the decision itself.

### 2. Open banking is becoming the data foundation for AI services

The rapid growth of regulated data-sharing requests gives financial institutions and fintechs a stronger basis for budgeting, affordability analysis, cash-flow forecasting and personalised financial support.

But open banking does not solve data quality. Institutions still need to manage:

- Identity matching.
- Inconsistent transaction descriptions.
- Missing or incomplete histories.
- Consent expiry and revocation.
- Data lineage.
- Different definitions of income and expenditure.
- Responsibility when third-party data is wrong.

Westpac’s requirement that customers review categorised data illustrates the continuing importance of customer control.

### 3. Adoption evidence is improving faster than outcome evidence

There is now credible evidence that AI systems are operating in New Zealand finance. The weaker evidence concerns whether they improve customer outcomes.

Public disclosures commonly report:

- Time saved.
- Calls shortened.
- More interactions processed.
- More fraud detected.
- Faster application preparation.
- Increased staff capacity.

They rarely report:

- Hallucination or error rates.
- Human override rates.
- False positives and false negatives.
- Customer complaints and remediation.
- Performance by demographic group.
- Model drift.
- Total cost of ownership.
- Workforce redeployment or job-quality effects.

This makes comparisons difficult and can cause announcements to appear more mature than their evidence base.

### 4. Agentic finance is progressing through permissioning

The local pattern is constrained access:

- Read-only portfolio access rather than trading.
- Authenticated payment demonstrations rather than unrestricted spending.
- Automated application preparation rather than approval.
- Agent clauses in banking terms rather than open account access.
- Behavioural monitoring of agent use rather than reliance on credentials alone.

This suggests that identity, authority, auditability, limits and reversibility will shape New Zealand’s agentic finance market as much as model capability.

### 5. Insurance is likely to expand through operational niches

Insurance has several strong candidates for further adoption:

- Claims triage.
- Document extraction.
- Fraud detection.
- Contact-centre guidance.
- Underwriting information retrieval.
- Next-best-action prompts.
- Developer and back-office productivity.

The sector is less likely to move immediately to fully automated complex claims or pricing decisions. Data quality, exception handling, fairness and the need to explain outcomes remain constraints.

### 6. Consumer trust is likely to decline as consequence increases

Customers may accept AI for transaction search, fraud warnings or administrative support more readily than for loan approval, claim denial or personalised investment advice.

That implies that future adoption will depend not only on accuracy but also on:

- Plain-language explanations.
- Easy correction.
- Human escalation.
- Accessible complaints processes.
- Clear disclosure when AI materially influences an outcome.
- Assurance that the institution remains accountable.

## Outlook

### Through 2027

The most important developments to watch are:

1. **Publication of the FMA’s AI-in-financial-advice findings**  
   The sector needs clearer distinctions between internal productivity tools, adviser copilots, digital guidance, personalised recommendations and AI-generated regulated advice.

2. **Evidence from Kiwibank’s account-information rollout**  
   The 1 December 2026 regulatory milestone should broaden the open-banking ecosystem. The key question is whether customer adoption and commercial use follow technical availability.

3. **AI-assisted lending outcomes**  
   Stakeholders should look for customer correction rates, application times, affordability outcomes, exclusion effects and remediation data.

4. **Fraud-network performance**  
   The BioCatch deployment and other industry initiatives should eventually be assessed using New Zealand-specific data on fraud losses, blocked payments, false positives and customer recovery.

5. **Claims automation at scale**  
   Insurers should disclose eligibility rules, exception rates, claim values, customer appeals and outcomes—not just successful straight-through cases.

6. **Agentic payments and account access**  
   ASB’s terms changes and Sharesies’ read-only approach suggest that customer-controlled agents will expand cautiously. The next meaningful evidence threshold is controlled real-world use with limits, audit trails and dispute arrangements.

7. **Third-party and concentration-risk supervision**  
   Boards should expect more questions about model inventories, cloud dependencies, provider failure scenarios, data sovereignty, incident response and manual fallback capability.

The likely path is incremental rather than revolutionary:

- AI copilots will become standard across service, advice and operations.
- Fraud and scam controls will become more behavioural and networked.
- Open-banking data will support more cash-flow and embedded-finance services.
- Hybrid advice models will expand under closer conduct scrutiny.
- Lending and claims automation will grow in narrow, rule-defined segments.
- Banks and insurers will formalise AI inventories, approval processes and supplier controls.
- Agent access will develop through scoped permissions rather than unrestricted delegation.

The main strategic risk is not slow adoption. It is adoption that expands faster than measurement, accountability, resilience and customer-remediation capability.

## Overall Assessment

As at **2 December 2026**, AI in Aotearoa New Zealand finance is operationally established in customer service, internal productivity, open banking, fraud controls and selected insurance workflows. Lending and advice are moving closer to AI-assisted decision preparation, while agentic finance remains controlled and experimental.

Since the previous update:

- Regulated open banking has grown sharply and Kiwibank’s account-information obligation has taken effect.
- Westpac’s automated categorisation has brought open banking directly into a personal-loan workflow.
- ASB has written automated-agent controls into its banking terms.
- Four major banks have joined a shared behavioural fraud-intelligence network.
- Kiwibank and Tower have disclosed more concrete enterprise and internal AI use.
- The FMA has published a scaled-advice case study, but its AI-specific thematic review remains unfinished.
- The RBNZ and FMA have made cyber, governance, supplier and concentration risks an active supervisory focus.
- No evidence has emerged of scaled autonomous lending, regulated advice, investment management, complex claims adjudication or unrestricted agentic payments.

The dominant operating model remains:

> **AI as copilot, classifier, data-preparation layer, workflow engine and bounded automation—with human accountability retained for higher-consequence outcomes.**

The central question for 2027 is whether financial institutions can demonstrate that these systems produce reliable and fair customer outcomes, remain resilient when models or providers fail, protect privacy and agency, and preserve meaningful human accountability as AI moves closer to execution.