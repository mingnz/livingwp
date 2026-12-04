---
article: true
article_history: true
article_kind: snapshot
article_latest: true
article_series: nz
article_summary: >-
  November and early December exposed the next challenge for New Zealand’s AI
  adoption: moving from pilots and productivity claims to trustworthy decisions
  in public services. Business use is broadening, but high-stakes deployments
  are revealing gaps in governance, transparency and human oversight.
article_updated_at: '2026-12-04T17:50:53+13:00'
article_version: false
description: >-
  November and early December exposed the next challenge for New Zealand’s AI
  adoption: moving from pilots and productivity claims to trustworthy decisions
  in…
permalink: /whitepaper/nz/
title: State of AI in New Zealand
---

# State of AI in New Zealand

November and early December exposed the next challenge for New Zealand’s AI adoption: moving from pilots and productivity claims to trustworthy decisions in public services. Business use is broadening, but high-stakes deployments are revealing gaps in governance, transparency and human oversight.

## Executive Summary

The past month was less about new national strategy than about **testing whether existing institutions can safely absorb AI**.

The clearest positive signal was continued ecosystem activity. The [Aotearoa AI Awards](https://aiforum.org.nz/2026/11/19/aotearoa-ai-awards-2026-celebrates-ai-creating-impact-across-aotearoa/) recognised work across research, implementation, health education, Māori and Pasifika technology, and commercial innovation. Nearly 100 nominations had been received, suggesting that New Zealand’s AI capability is becoming broader and more visible even without a major locally developed foundation model or large venture-capital surge. ([aiforum.org.nz](https://aiforum.org.nz/2026/11/19/aotearoa-ai-awards-2026-celebrates-ai-creating-impact-across-aotearoa/?utm_source=openai))

The more consequential developments were in the public sector. An [OIA-based report on MBIE](https://b2bnews.co.nz/news/mbie-dropped-its-ai-policy-while-testing-ai-on-ministers-mail/) described the ministry abandoning a dedicated AI policy while testing AI agents for ministerial correspondence. Separately, ACC confirmed that 52.3% of claims flagged by its HICO tool between **20 June and 1 December** subsequently had weekly compensation ceased. In both cases, the AI did not formally make the decision, but it influenced work at a point where human reviewers and affected members of the public carry the consequences. ([b2bnews.co.nz](https://b2bnews.co.nz/news/mbie-dropped-its-ai-policy-while-testing-ai-on-ministers-mail/?utm_source=openai))

That marks a change from October and November. Earlier activity focused on transparency registers, business guidance, standards, surveys and controlled pilots. The latest evidence shows the harder governance problem: **human oversight can become nominal when staff accept system-generated recommendations or drafts with limited scrutiny**.

New Zealand’s political transition also continued to constrain national policy. The **7 November 2026 election** left the incumbent coalition one seat short of a majority, with negotiations continuing into early December. The caretaker setting makes major new AI policy, funding and regulatory decisions less likely until a government is formed. ([dpmc.govt.nz](https://www.dpmc.govt.nz/sites/default/files/2026-11/co-26-7-government-decision-making-caretaker-government.pdf?utm_source=openai#page=1))

The overall assessment is **broadening adoption, but rising accountability risk**. New Zealand is becoming more capable at applying AI in specific sectors. It is not yet demonstrating that those applications are consistently governed, independently evaluated or connected to a coherent national AI programme.

## What Happened in the Past Month

### Public-sector AI moved from productivity tool to accountability issue

The most important development was the disclosure that MBIE had stopped work on a standalone AI policy while expanding practical experimentation.

According to reporting based on an OIA response, MBIE’s early trial of Microsoft Copilot for ministerial correspondence identified risks including portfolio overreach, generalised or inaccurate drafting, inappropriate tone and incomplete placeholders. The assessment also found that many staff accepted the first draft or made only minor edits. Despite those findings, MBIE decided to manage AI through existing technology and business policies rather than maintain a dedicated AI policy, and has begun testing AI agents on ministerial correspondence. ([b2bnews.co.nz](https://b2bnews.co.nz/news/mbie-dropped-its-ai-policy-while-testing-ai-on-ministers-mail/?utm_source=openai))

The issue is not necessarily whether every agency needs a separate AI policy. A business-as-usual approach can be reasonable where existing privacy, security, records-management and accountability controls are strong. The concern is the timing: **governance was simplified while the technology was becoming more autonomous and the use case more politically sensitive**.

Ministerial correspondence is not ordinary administrative text. It can communicate government policy, create commitments, affect regulated organisations and shape public trust. The trial therefore provides a useful national warning: a human sign-off requirement is not sufficient if reviewers are poorly trained, rushed, or inclined to trust an apparently plausible machine-generated answer.

### ACC’s HICO tool made the consequences of AI-assisted triage visible

ACC provided an even sharper example of AI influencing access to public support.

The HICO system was introduced to identify minor-injury claims for staff review. ACC says the tool did not make decisions and was intended only to flag cases for further action. Between **20 June and 1 December**, it identified **2,282 claims**. Of those, 52.3% had weekly compensation ceased, 5% required further information, and 42.7% resulted in no further action. ACC said it could not immediately provide figures for cases where claimants received increased entitlements. ([newsminimalist.com](https://www.newsminimalist.com/articles/acc-data-shows-ai-flagged-injury-claims-often-lose-compensation-34cbaa8c?utm_source=openai))

The figures do not demonstrate that the model was wrong: a flagged case may appropriately require reassessment, and cessation may follow a legitimate human review. But they do demonstrate that the tool was not merely administrative. Its output concentrated attention on a particular group of claimants and was associated with consequential decisions about compensation.

The Ombudsman is investigating ACC’s redaction of the prompts used to instruct the model. That makes transparency a central issue. People affected by an AI-assisted process need to know what information was used, how the system was tested, what the human reviewer considered, and how an incorrect result can be challenged. ([newsminimalist.com](https://www.newsminimalist.com/articles/acc-data-shows-ai-flagged-injury-claims-often-lose-compensation-34cbaa8c?utm_source=openai))

Compared with the Police transcription rollout discussed in the previous snapshot, ACC is a more difficult class of deployment. Transcription can be checked against an audio recording. Claims triage involves judgement, incomplete information and the allocation of scarce institutional attention. The required safeguards are therefore stronger than simple human proofreading.

### Regulators continued to translate general principles into sector practice

The Commerce Commission’s **18 November** guidance remained one of the month’s most useful regulatory developments. It explains that the Fair Trading Act and Commerce Act continue to apply when businesses use AI for marketing, pricing, customer interaction, recommendations or competition. Businesses remain responsible for AI-generated claims, false reviews, misleading endorsements, algorithmic coordination and other harmful outcomes. ([comcom.govt.nz](https://www.comcom.govt.nz/news-and-media/news-and-events/2026/commerce-commission-issues-ai-guidance-for-new-zealand-businesses/?utm_source=openai))

Standards New Zealand added another layer on **20 November**, releasing **59 internationally adopted publications** spanning AI, privacy, cyber security, digital identity, IT governance, service management and quantum computing. These are not new statutory obligations, but they give organisations a common technical vocabulary and a route towards internationally recognisable governance practices. ([standards.govt.nz](https://www.standards.govt.nz/news-and-updates/new-digital-standards-support-a-more-trusted-connected-new-zealand?utm_source=openai))

The pattern is now clear. New Zealand is building an AI governance system through existing institutions rather than a single AI Act. The Commerce Commission is dealing with market and consumer harms; financial regulators are dealing with cyber and concentration risk; the NCSC is dealing with hostile use; standards bodies are providing technical references; and public agencies are developing their own controls.

That approach is pragmatic, but fragmented. The ACC and MBIE cases show why coordination, disclosure and independent assurance matter even when no agency is formally using AI to make the final decision.

### The national AI ecosystem showed breadth more than scale

The [2026 Aotearoa AI Awards](https://aiforum.org.nz/2026/11/19/aotearoa-ai-awards-2026-celebrates-ai-creating-impact-across-aotearoa/) highlighted a growing range of local activity. Victoria University of Wellington’s Professor Mengjie Zhang was recognised as AI Research Pioneer, while other awards covered implementation, health education, Māori and Pasifika AI, commercial innovation and emerging companies. ([aiforum.org.nz](https://aiforum.org.nz/2026/11/19/aotearoa-ai-awards-2026-celebrates-ai-creating-impact-across-aotearoa/?utm_source=openai))

The awards are not an economic impact measure, and they should not be read as evidence that New Zealand has solved commercialisation or scale. Their significance is ecosystemal: the country now has enough activity across research, applied products and culturally grounded innovation to support a national awards programme with nearly 100 nominees. ([aiforum.org.nz](https://aiforum.org.nz/wp-content/uploads/2026/11/TechNZ_Impact_Report_2026_AIForumNZ.pdf?utm_source=openai#page=2))

Several of the recognised projects also reinforce the pattern visible in earlier snapshots. New Zealand’s strongest AI opportunities are often **domain-specific and data-connected** rather than attempts to compete directly with the largest overseas model developers. Medical education, te reo Māori learning, agritech, public administration and operational software remain more plausible areas of local advantage than frontier-scale general-purpose models.

### New Zealand continued to participate in international AI weapons diplomacy

At the Convention on Certain Conventional Weapons meetings in November, New Zealand joined Austria, Belgium, Brazil, Ireland, Mexico and Panama in proposing negotiations towards a legally binding agreement on autonomous weapons. The talks ended without a firm commitment to begin negotiations, but New Zealand’s participation places it among countries seeking international controls on weapons systems that can select and engage targets with limited human intervention. ([apnews.com](https://apnews.com/article/1ff519255c145105360b04961d136081?utm_source=openai))

This is separate from domestic commercial AI policy, but it is relevant to the country’s wider position. New Zealand is increasingly active in AI risk discussions internationally even while domestic policy remains based largely on existing law, sector guidance and procurement controls.

### The election continued to delay national AI choices

The official result of the **7 November 2026 election** left National, ACT and New Zealand First with 65 seats, one short of a majority, while the Opportunity Party held seven seats. Coalition or confidence-and-supply negotiations therefore became necessary. ([elections.nz](https://elections.nz/assets/pagecomponent-file-files/Attachment-C-Preliminary-and-official-result-comparison.pdf?utm_source=openai#page=1))

For AI, the practical effect is delay. Campaign proposals involving an Office of AI, creator protections, online safety, data-centre obligations and research investment remain subject to negotiations and ministerial priorities. The Department of the Prime Minister and Cabinet’s caretaker guidance states that significant new policy initiatives, major funding decisions and long-term regulatory matters may need to wait until a new government is formed. ([dpmc.govt.nz](https://www.dpmc.govt.nz/sites/default/files/2026-11/co-26-7-government-decision-making-caretaker-government.pdf?utm_source=openai#page=1))

The pause is particularly significant because the previous snapshot identified the national AI Research Platform as unresolved. The latest public information from NZIAT still describes the investment and decision-making process as having moved from MBIE to NZIAT, but does not publicly identify a successful platform, contract, funding allocation or delivery timetable. ([nziat.co.nz](https://www.nziat.co.nz/our-work/artificial-intelligence-ai/?utm_source=openai))

## Trend Line Across Recent Snapshots

The movement across 2026 now looks like this:

- **March:** compute, infrastructure, privacy guidance and the proposed national AI Research Platform dominated.
- **May and June:** government emphasised small-business adoption, public-service tooling, health applications and cyber preparedness.
- **July and August:** infrastructure, NZIAT, Datagrid, public-sector capability and startup activity became more visible.
- **September:** business adoption, health pilots, cyber risk and data-centre politics broadened the conversation.
- **October:** regulators, public agencies and tertiary institutions moved towards transparency, procurement and accountability.
- **November and early December:** adoption became measurable, governance entered ordinary business law, and high-stakes public-sector deployments exposed the limits of nominal human oversight.

The momentum is still **broadening**, but it is no longer moving in a single direction.

The adoption side is becoming stronger:

- 52% of surveyed businesses reported using AI, with a further 18% planning to adopt it;
- businesses are reporting productivity and information-access gains;
- sector-specific products and services are emerging;
- public agencies are moving from experimentation towards operational use;
- standards, regulator guidance and cyber advice are becoming more practical.

The accountability side is becoming more demanding:

- AI-assisted decisions can affect compensation and access to public services;
- staff may accept machine-generated drafts without sufficient scrutiny;
- affected people may struggle to understand or challenge AI-assisted outcomes;
- existing agency policies may not be designed for agents or high-volume automated triage;
- public disclosure remains uneven.

This is a more mature but also more uncomfortable phase than the one described in the August and September snapshots. The question is no longer simply whether New Zealand organisations are using AI. It is whether they can show that the systems are accurate, contestable, culturally appropriate and subject to meaningful human judgement.

## What Looks Quiet, Unchanged, or Early

**The national AI Research Platform remains unresolved in public view.** NZIAT is now the visible institutional home for the investment process and says it is establishing an AI Growth Engine, but there is still no publicly assessable announcement of the platform itself. The gap between the promised up-to-$70 million investment and visible delivery remains one of the country’s clearest AI policy weaknesses. ([nziat.co.nz](https://www.nziat.co.nz/our-work/artificial-intelligence-ai/?utm_source=openai))

**There was no major new local foundation model or AI infrastructure commitment.** The month did not produce a commercial announcement comparable to Datagrid’s earlier infrastructure milestones or a local funding round large enough to change the national venture picture. New Zealand’s commercial AI story remains concentrated in applied verticals, including agritech, education, health and workflow software.

**Health remained active but bounded.** The sector continues to produce supervised pilots and AI-enabled navigation, triage and education tools. There was no new nationwide clinical deployment in the past month that materially changed the previous assessment that health AI is progressing through controlled use cases rather than system-wide transformation.

**Tertiary-sector AI procurement remains without a public implementation outcome.** The national generative-AI procurement led by the Tertiary Education Commission could affect hundreds of thousands of staff and students, but no supplier selection or rollout timetable was publicly visible in the material reviewed for this snapshot.

**A comprehensive cross-sector regulatory framework remains absent.** New Zealand now has a growing collection of guidance from regulators, standards bodies, public agencies and professional authorities. That is more concrete than a general principles document, but it leaves organisations and affected individuals navigating a patchwork of responsibilities.

**Independent outcome measurement is still limited.** The national business survey provides valuable baseline evidence, but most reported gains remain self-reported. The ACC and MBIE cases also show that measuring speed or throughput is not enough: public-sector AI needs evaluation of error rates, distributional effects, appeals, staff behaviour and impacts on affected communities.

## Overall Assessment

The latest month was a **stress test for New Zealand’s AI governance**.

Business adoption continues to broaden, and the national ecosystem is more substantial than it was at the start of 2026. The Aotearoa AI Awards, sector-specific products, standards activity and business survey all point to AI becoming a normal part of New Zealand’s economic and institutional landscape.

But the most important evidence came from failure modes rather than success stories.

MBIE’s Copilot experience suggests that human review can become a formality when staff trust plausible machine-generated text. ACC’s HICO figures show that a system described as a triage tool can materially shape who receives continued compensation. Both cases challenge the idea that an organisation has managed AI simply because a person remains nominally responsible for the final decision.

The national trajectory is therefore best described as **selective acceleration with uneven institutional readiness**.

What is active:

- business adoption and workflow automation;
- practical regulator and standards guidance;
- cyber-risk preparation;
- applied agritech, health, education and operational AI;
- public-sector experimentation;
- Māori and Pasifika AI capability-building;
- international diplomacy on high-risk AI applications.

What remains early or stalled:

- the national AI Research Platform;
- coordinated tertiary deployment;
- comprehensive cross-sector regulation;
- independent measurement of productivity and social outcomes;
- large-scale clinical adoption;
- frontier-model and venture-capital scale.

The next phase should be judged less by the number of pilots launched than by the quality of evidence around them. Organisations need to publish what systems do, what data they use, how they were tested, who reviews outputs, what happens when they fail, and how affected people can seek correction.

New Zealand is no longer waiting for AI adoption to begin. It is now confronting the more difficult question: **can public and private institutions scale AI without making accountability too easy to delegate and too hard to see?**