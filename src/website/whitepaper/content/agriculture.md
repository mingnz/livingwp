---
article: true
article_history: true
article_kind: industry
article_latest: true
article_series: agriculture
article_summary: >-
  New Zealand agriculture’s AI frontier is moving from sensing to action:
  Halter’s Mav is in beta, Herd-i and Aimer are scaling, and LIFT is testing
  farm-system change. Independent evidence of sector-wide returns, however,
  remains limited.
article_updated_at: '2026-12-02T06:49:13+13:00'
article_version: false
description: >-
  New Zealand agriculture’s AI frontier is moving from sensing to action:
  Halter’s Mav is in beta, Herd-i and Aimer are scaling, and LIFT is testing
  farm-system…
permalink: /whitepaper/agriculture/
title: AI in Agriculture
---

# AI in Agriculture in New Zealand: A Living Whitepaper

New Zealand agriculture’s AI frontier is moving from sensing to action: Halter’s Mav is in beta, Herd-i and Aimer are scaling, and LIFT is testing farm-system change. Independent evidence of sector-wide returns, however, remains limited.

## Executive Summary

- **The national adoption baseline is becoming more reliable, but agriculture remains behind the wider economy.** The new MBIE–Stats NZ Survey of Business Operations found that 52% of New Zealand businesses with six or more employees were using AI. Separate AWS research put agriculture, forestry and fishing adoption at 39%, compared with 50% nationally. These surveys are not directly comparable, but both indicate a substantial gap between experimentation and deep operational use. ([MBIE and Stats NZ](https://www.mbie.govt.nz/about/news/new-zealand-businesses-report-productivity-gains-from-ai)) ([AWS research](https://www.aboutamazon.com.au/news/aws/kiwi-businesses-are-turning-ai-ambition-into-impact-one-year-in)) ([mbie.govt.nz](https://www.mbie.govt.nz/about/news/new-zealand-businesses-report-productivity-gains-from-ai?utm_source=openai))
- **Customer-facing agricultural AI is becoming more action-oriented.** Halter’s Mav is now available in beta to eligible New Zealand dairy farms, combining live farm data with an AI assistant that can recommend and, with approval, carry out operational changes. This is a significant product step, but Mav’s performance and farm-level returns remain company-reported and independently unverified. ([Mav](https://www.halterhq.com/en-nz/mav)) ([Farmers Weekly account](https://www.farmersweekly.co.nz/technology/halter-launches-mav-ai-tool-for-farmers/)) ([halterhq.com](https://www.halterhq.com/en-au/mav))
- **Livestock computer vision is moving beyond pilots.** Herd-i reports monitoring 145,000 cows on approximately 130 farms, while Halter says its collars are now used on about one million New Zealand dairy cows. Both figures are self-reported and do not establish the proportion of farms using the systems actively or the average financial return. ([Herd-i](https://herd-i.com/herd-i-sponsors-nzdia)) ([Halter milestone report](https://www.farmersweekly.co.nz/news/halter-collars-now-on-one-million-nz-dairy-cows/)) ([herd-i.com](https://herd-i.com/herd-i-sponsors-nzdia?utm_source=openai))
- **Aimer is scaling commercially while its government-backed AI-agent project remains early.** The company has raised NZ$3 million to develop a beef product planned for 2027 and says its pasture platform is used by more than 800 dairy farms across New Zealand, Chile and the United Kingdom. The MPI project tracker, however, recorded only NZ$25,489 of government contribution spent as at 30 September 2026 against a NZ$600,000 allocation. This indicates an active commercial business alongside a still-developing public co-investment project. ([Aimer funding announcement](https://www.aimer-farming.com/blog-articles/aimer-farming-raises-3-million-to-bring-pasture-tech-to-kiwi-beef-farmers-and-new-markets)) ([MPI project tracker](https://www.mpi.govt.nz/funding-rural-support/sustainable-food-fibre-futures/primary-sector-investment-projects)) ([aimer-farming.com](https://www.aimer-farming.com/blog-articles/aimer-farming-raises-3-million-to-bring-pasture-tech-to-kiwi-beef-farmers-and-new-markets?utm_source=openai))
- **Horticultural AI is gaining infrastructure but remains largely pre-commercial.** Hectre’s Auckland laboratory is now operating, with a three-year programme developing hyperspectral imaging for internal fruit quality. Commercial validation is targeted for June 2028; the system is not yet evidence of production-scale deployment. ([University of Auckland](https://www.auckland.ac.nz/en/news/2026/11/02/new-hectre-lab-fruit-innovation.html)) ([auckland.ac.nz](https://www.auckland.ac.nz/en/news/2026/11/02/new-hectre-lab-fruit-innovation.html))
- **LIFT has created one of the country’s strongest real-world evidence programmes.** Nine commercial sheep and beef farms have been onboarded to test virtual fencing and related grazing-system changes. The programme is now operational, but outcome data on profit, production, animal welfare and environmental performance is still ahead. ([Pāmu LIFT update](https://www.pamunewzealand.com/lift-programme-news/lift-programme-names-nine-farms-taking-virtual-fencing-from-planning-to-practice)) ([pamunewzealand.com](https://www.pamunewzealand.com/lift-programme-news/lift-programme-names-nine-farms-taking-virtual-fencing-from-planning-to-practice))
- **Government policy is still enabling rather than prescriptive.** New Zealand continues to rely on existing, technology-neutral law and responsible-AI guidance. Sector-specific issues—animal welfare, privacy, biosecurity, data ownership, interoperability and drone safety—are being handled through separate regulatory and industry processes.
- **Independent evidence remains the central weakness.** Commercial deployments are real, but most quantified benefits are vendor-, farmer- or programme-reported. There is still no national, independently verified estimate of AI’s effect on agricultural productivity, emissions, animal welfare or farm profitability.

New Zealand agriculture is therefore **commercially active but not broadly transformed**. Adoption is strongest where AI is attached to a repeated operational decision and supported by hardware, connectivity, data and human expertise.

## What Has Changed Since the Last Update

### The sector now has an official economy-wide adoption measure

The new Survey of Business Operations 2026 is an important improvement in the evidence base. MBIE and Stats NZ surveyed almost 10,000 businesses with six or more employees and found that 52% were using AI, with a further 18% planning to do so. Among AI users, 68% reported operational benefits and almost 60% reported increased worker productivity. These are self-reported business outcomes, not independently audited productivity estimates. ([SOBO 2026](https://www.mbie.govt.nz/business-and-employment/business/support-for-business/survey-of-business-operations-2026)) ([MBIE summary](https://www.mbie.govt.nz/about/news/new-zealand-businesses-report-productivity-gains-from-ai)) ([mbie.govt.nz](https://www.mbie.govt.nz/business-and-employment/business/support-for-business/survey-of-business-operations-2026?utm_source=openai))

The survey does not remove the need for sector-specific data. AWS’s separate research reported agriculture, forestry and fishing adoption at 39%, with only a small proportion of users at an advanced stage. The two figures use different samples and methodologies, but the direction is consistent: agricultural businesses are less likely than the average New Zealand business to have embedded AI deeply in core operations. ([6degreesmedia.com.au](https://6degreesmedia.com.au/wp-content/uploads/2026/10/UNLOCKING-NEW-ZEALANDS-AI-POTENTIAL-2026_ENG-1.pdf?utm_source=openai#page=9))

This also clarifies why company-level success stories can coexist with limited farm-gate adoption. A sector can produce globally competitive agritech companies while most businesses use AI only for isolated tasks, basic software functions or not at all.

### Halter has launched Mav as a live farm assistant

The largest product change is Halter’s launch of Mav, an AI assistant connected to Halter’s existing livestock, pasture, mating, health and grazing data.

Mav is currently available to New Zealand dairy farms on Halter’s Pro and Unlimited plans during beta. It can answer farm-specific questions, generate scheduled updates and propose actions such as changing grazing targets or moving animals between mobs. Halter says changes require farmer approval and that Mav is designed to support, rather than replace, veterinarians and consultants. ([Mav product page](https://www.halterhq.com/en-nz/mav)) ([halterhq.com](https://www.halterhq.com/en-au/mav))

This represents a shift from AI as a monitoring layer to AI as an interaction and workflow layer. Farmers do not need to open multiple dashboards or manually interpret every alert; the system attempts to connect the information to a decision.

The deployment is still limited. Mav is a beta product for a subset of Halter’s New Zealand dairy customers, not a general agricultural assistant. Halter has reported more than 100,000 questions during the beta rollout, but this is a company-reported usage measure rather than an independent assessment of answer quality, decision accuracy or financial value. ([Farmers Weekly report](https://www.farmersweekly.co.nz/technology/halter-launches-mav-ai-tool-for-farmers/)) ([farmersweekly.co.nz](https://www.farmersweekly.co.nz/technology/halter-launches-mav-ai-tool-for-farmers/?utm_source=openai))

### Halter’s hardware footprint has continued to expand

Halter has also reported that its collars are now worn by approximately one million New Zealand dairy cows, or about 21% of the national dairy herd. The figures come from the company and should not be read as an independently audited measure of active customers, system uptime or farm outcomes. ([Farmers Weekly report](https://www.farmersweekly.co.nz/news/halter-collars-now-on-one-million-nz-dairy-cows/)) ([farmersweekly.co.nz](https://www.farmersweekly.co.nz/news/halter-collars-now-on-one-million-nz-dairy-cows/?utm_source=openai))

The scale matters because it creates a large operating base for Halter’s software and data products. It also strengthens the company’s ability to train models on repeated observations of animal behaviour, pasture conditions and farm decisions.

However, scale does not eliminate the reliability question. Hardware, batteries, connectivity, collar fit, software alerts and farm support all form part of the service. In physical agriculture, the commercial test is whether the complete system works reliably through difficult seasons, not simply whether the underlying model performs well in a controlled evaluation.

### Herd-i has emerged as another substantial livestock deployment

Herd-i provides a useful counterpoint to Halter. Its in-shed camera system monitors cows as they leave the dairy, using computer vision to score locomotion and body condition. The company reports that the system is now used on approximately 130 farms and monitors 145,000 cows daily, more than double the number reported a year earlier. ([Herd-i](https://herd-i.com/herd-i-sponsors-nzdia)) ([Farmers Weekly coverage](https://www.farmersweekly.co.nz/technology/ai-cow-monitoring-technology-gains-ground-on-nz-dairy-farms/)) ([herd-i.com](https://herd-i.com/herd-i-sponsors-nzdia?utm_source=openai))

This is a clear operating deployment rather than a research announcement. It is also a relatively contained use case: cameras are installed in a fixed dairy-shed environment, the system observes every cow at a repeated point in the milking process, and farm staff receive prioritised information.

The evidence of impact remains mixed. A Canterbury farmer described fewer cows being flagged for lameness over successive seasons and lower animal-health costs, but the account is individual and not a controlled evaluation. Herd-i has also cited an independent case study reporting reductions in lameness and antibiotic use, although the company’s public material does not provide enough detail to generalise those outcomes across farms. ([Herd-i expansion announcement](https://herd-i.com/herd-i-appoints-ceo-to-lead-u-s-expansion)) ([herd-i.com](https://herd-i.com/herd-i-appoints-ceo-to-lead-u-s-expansion?utm_source=openai))

### Aimer has secured new capital but its public-sector project is still early

Aimer Farming has raised NZ$3 million to extend its pasture-management platform into beef farming, improve its dairy product and expand satellite-based measurement. The company says its platform is used by more than 800 dairy farms across New Zealand, Chile and the United Kingdom. Those are company-reported commercial figures. ([Aimer announcement](https://www.aimer-farming.com/blog-articles/aimer-farming-raises-3-million-to-bring-pasture-tech-to-kiwi-beef-farmers-and-new-markets)) ([aimer-farming.com](https://www.aimer-farming.com/blog-articles/aimer-farming-raises-3-million-to-bring-pasture-tech-to-kiwi-beef-farmers-and-new-markets?utm_source=openai))

The planned beef product is important because beef farms have different measurement, stocking and finishing requirements from dairy farms. Aimer’s strategy is to turn pasture measurement into a broader operating system for feed planning and animal performance, rather than limit the product to data collection.

The government-backed AI-agent project should be treated separately. MPI describes a three-year project intended to test AIMER across hundreds of farms and develop recommendations around grazing, feed supply, productivity and emissions. Its project tracker recorded NZ$25,489 of MPI spending as at 30 September 2026. That does not prove delay or failure—spending is not a complete measure of technical progress—but it does show that the public co-investment project had not yet become evidence of scaled national deployment. ([MPI project information](https://www.mpi.govt.nz/dmsdocument/71899/direct#page=1)) ([mpi.govt.nz](https://www.mpi.govt.nz/dmsdocument/71899/direct?utm_source=openai#page=1))

### Hectre’s laboratory has converted an announcement into a development programme

Hectre’s Auckland laboratory officially opened on 27 October. The facility supports a near-NZ$5 million, three-year programme developing hyperspectral imaging to detect internal defects, maturity, starch content and firmness without cutting fruit. ([University of Auckland](https://www.auckland.ac.nz/en/news/2026/11/02/new-hectre-lab-fruit-innovation.html)) ([auckland.ac.nz](https://www.auckland.ac.nz/en/news/2026/11/02/new-hectre-lab-fruit-innovation.html))

This is a meaningful step beyond a grant announcement because research infrastructure is now in place and the company has published staged technical milestones. Hectre is targeting an algorithm with at least 80% accuracy by June 2027 and a prototype validated in commercial packhouse conditions by June 2028.

The distinction between existing and new products remains important. Hectre’s external-fruit assessment tools are already commercial, with the company reporting use in 22 countries. Internal-fruit analysis is still research and validation work. Accuracy, throughput, cultivar variation, seasonal change and integration with packhouse systems will determine whether the project becomes a production technology.

### Pāmu has strengthened its internal digital capability

Pāmu has appointed Hannah Ross-McAlpine as chief technology and digital officer, with responsibility spanning digital strategy, data, infrastructure, cyber security and emerging technologies. The appointment follows a period in which Pāmu says technology and data moved from a support function to a more central business role. ([ChannelLife](https://channellife.co.nz/story/pamu-appoints-hannah-ross-mcalpine-as-digital-chief)) ([channellife.co.nz](https://channellife.co.nz/story/pamu-appoints-hannah-ross-mcalpine-as-digital-chief))

This is not evidence of a new AI deployment by itself. It is evidence of organisational preparation. Pāmu’s network of 112 farms gives it a potential test environment for technology under commercial conditions, and its role in LIFT gives the organisation a direct interest in evaluating whether digital systems change farm performance.

The broader lesson is that AI adoption requires more than buying a model or subscribing to software. Businesses need people responsible for data quality, connectivity, implementation, cyber security, vendor management and change across farm teams.

### The national AI platform remains difficult to assess

The New Zealand Institute for Advanced Technology says it is establishing an AI Growth Engine to connect research, talent, partnerships and investment. Public material continues to identify agriculture, bioeconomy and outdoor physical AI as important application areas. However, it does not yet provide a clearly documented, agriculture-facing service with public access arrangements, operating deployments or measurable farm outcomes. ([NZIAT](https://www.nziat.co.nz/our-work/artificial-intelligence-ai)) ([nziat.co.nz](https://www.nziat.co.nz/our-work/artificial-intelligence-ai/))

The unresolved status matters because the platform was intended to address exactly the constraints affecting agricultural AI: shared datasets, outdoor test sites, low-power computing, physical-AI safety and translation from research to commercial tools. Until the final structure, delivery milestones and user-access model are visible, it remains a strategic investment pathway rather than an operating agricultural capability.

## Current State of AI Adoption

### Livestock and pastoral systems

Livestock remains the most advanced area of agricultural AI adoption in New Zealand.

The leading systems are not standalone models. They combine sensors, cameras, GPS, satellite data, connectivity, farm-management software and human workflows. The commercial value comes from integrating the technology into decisions farmers already make:

- Which animals require attention?
- When should a mob move?
- How much pasture is available?
- Which paddocks should be deferred or harvested?
- Which animals are ready for mating, treatment or drafting?
- How can labour be reduced without losing oversight?

Halter’s collars and platform address animal movement, pasture management, mating and behaviour. Herd-i focuses on repeated computer-vision observations of cows. Aimer focuses on pasture measurement, forecasting and feed decisions. Each is narrower than a general-purpose farm intelligence system, but each has a clearer path to adoption because the use case is specific and recurring.

The next product layer is conversational and agentic AI. Mav illustrates this direction by allowing farmers to query several data streams through one interface and request approved changes. Aimer’s government-supported work points in a similar direction, although its public project remains early. The likely near-term model is not fully autonomous farming; it is AI that prepares recommendations, schedules work and surfaces exceptions while farmers or advisers retain control.

### Generative AI and farm administration

Generative AI remains more widely accessible than physical AI but less deeply embedded in farm operations.

Research commissioned by DairyNZ and undertaken by Perrin Ag found early use of ChatGPT, Claude, Gemini and Copilot for drafting documents, summarising technical information, analysing spreadsheets, translating instructions, preparing procedures and building farm-specific chatbots. A later discussion of the research reported that a survey of approximately 105 rural professionals found Copilot and ChatGPT were the most commonly used tools, with privacy the leading concern. ([Perrin Ag](https://www.perrinag.net.nz/news-and-community/artificial-intelligence-on-the-farm-practical-opportunities-for-new-zealand-dairy-farmers/)) ([NZ Association of Ruminant Nutritionists](https://nzarn.org.nz/2026/10/20/rachel-durie-practical-use-of-genai-insights-from-dairy-farmers-and-rural-professionals/)) ([perrinag.net.nz](https://www.perrinag.net.nz/news-and-community/artificial-intelligence-on-the-farm-practical-opportunities-for-new-zealand-dairy-farmers/?utm_source=openai))

The strongest current applications are low-risk, human-reviewed tasks:

- Drafting employment, health and safety or compliance documents.
- Summarising research and technical guidance.
- Translating farm instructions.
- Preparing meeting notes and reports.
- Searching trusted internal knowledge.
- Analysing spreadsheets and structured records.
- Supporting scenario discussions without making the final decision.

The central limitation is that general-purpose models do not automatically understand local farm conditions, tacit knowledge, animal-health context or the reliability of the data supplied to them. Their outputs need source control, review and clear boundaries around personal, commercial and animal-health information.

### Horticulture, weather and packhouse systems

Horticulture has a substantial AI pipeline, but deployment is uneven.

Hectre’s external inspection systems are commercial, while internal-fruit analysis remains in development. UC Vision and HoloCrop continue to work on three-dimensional crop reconstruction and fruit counting, while University of Canterbury researchers are developing an AI-enabled soil-moisture system combining sensors, satellite signals and modelling. These projects demonstrate strong technical capability but do not yet amount to widespread autonomous horticulture. ([University of Canterbury soil-moisture project](https://www.canterbury.ac.nz/news-and-events/news/2026/ai-powered-system-set-to-transform-water-use-for-farmers-)) ([canterbury.ac.nz](https://www.canterbury.ac.nz/news-and-events/news/2026/ai-powered-system-set-to-transform-water-use-for-farmers-?utm_source=openai))

There is also a wider layer of predictive environmental technology. Metris, for example, operates weather stations and sensors for orchard-specific frost, wind, evapotranspiration, soil-moisture and disease-risk information. This is valuable decision support, but not every predictive or sensor-based system should automatically be classified as AI. The distinction matters because agricultural technology discussions often conflate telemetry, rules-based alerts, statistical models and machine learning. ([Farmers Weekly on Metris](https://www.farmersweekly.co.nz/technology/weather-technology-takes-guesswork-out-of-orchard-management/)) ([farmersweekly.co.nz](https://www.farmersweekly.co.nz/technology/weather-technology-takes-guesswork-out-of-orchard-management/?utm_source=openai))

### Biosecurity and environmental monitoring

AI adoption is also expanding in the wider agricultural system, particularly in biosecurity.

The Government has been developing a generative-AI tool to assist with the document-heavy preparation of import health standards. A four-month pilot was announced in July, with final decisions remaining with Biosecurity New Zealand experts. No public evaluation of the pilot’s accuracy, time savings or ongoing operating status was identified in the available material. ([Beehive announcement](https://www.beehive.govt.nz/release/new-ai-tool-help-develop-biosecurity-standards)) ([beehive.govt.nz](https://www.beehive.govt.nz/release/new-ai-tool-help-develop-biosecurity-standards?utm_source=openai))

Biosecurity New Zealand has also tested AI-enabled cameras to monitor yellow-legged hornets, while Earth Sciences New Zealand researchers have developed a portable AI system to identify submerged invasive weeds in underwater video. The latter has been tested in several lakes and rivers, including Lake Whakatipu, the Kawarau River, Lake Wānaka and Lake Ōkataina. ([MPI hornet technology](https://www.mpi.govt.nz/news/media-releases/new-technology-introduced-for-autumn-push-in-hornet-eradication)) ([Earth Sciences New Zealand](https://earthsciences.nz/news/ai-helps-pinpoint-submerged-invasive-weeds-impacting-our-aquatic-environments)) ([mpi.govt.nz](https://www.mpi.govt.nz/news/media-releases/new-technology-introduced-for-autumn-push-in-hornet-eradication?utm_source=openai))

These applications show that agricultural AI is not confined to farm production. Biosecurity, environmental compliance, pest surveillance and market access may provide some of the strongest public-value use cases because early detection can prevent much larger losses.

### Physical AI and robotics

Physical AI remains less mature than software-based decision support.

Current New Zealand examples include:

- Virtual fencing and animal guidance.
- In-shed computer vision.
- Orchard scanning.
- Automated fruit inspection.
- Soil and weather sensing.
- Drone-based monitoring and application.
- AI-enabled pest surveillance.
- Research into autonomous vehicles and outdoor robotics.

The challenge is not only model performance. Physical systems must operate safely in variable terrain, weather, dust, darkness, poor connectivity and changing biological conditions. They must also be supportable by farm teams and have a fallback mode when hardware or communications fail.

Government reforms may widen access to agricultural drones, but the change is not yet in force. The announced notification-based pathway is expected to take effect in mid-2027 after detailed design and engagement. Under current guidance, agricultural spraying and topdressing by unmanned aircraft still require the relevant Part 102 certification. ([Beehive drone reform announcement](https://www.beehive.govt.nz/release/agricultural-productivity-soar-drone-reform)) ([CAA guidance](https://www.aviation.govt.nz/assets/drones/operating-considerations/UA-Operating-considerations_agrichemicals-and-VTA.pdf)) ([beehive.govt.nz](https://www.beehive.govt.nz/release/agricultural-productivity-soar-drone-reform?trk=public_post_comment-text&utm_source=openai))

## Governance, Policy and Regulation

### New Zealand remains principles-based and technology-neutral

New Zealand’s AI strategy continues to favour adoption through existing law, responsible-business guidance and sector-specific controls rather than a standalone AI Act. MBIE describes the approach as light-touch, principles-based and technology-neutral, relying on frameworks such as privacy, consumer protection, human rights, health and safety and environmental law. ([MBIE AI strategy](https://www.mbie.govt.nz/business-and-employment/economic-growth/digital-policy/new-zealands-ai-strategy-investing-with-confidence/addressing-barriers-to-ai-uptake-in-new-zealand)) ([mbie.govt.nz](https://www.mbie.govt.nz/business-and-employment/economic-growth/digital-policy/new-zealands-ai-strategy-investing-with-confidence/addressing-barriers-to-ai-uptake-in-new-zealand?utm_source=openai))

For agriculture, obligations may arise under:

- The Privacy Act 2020.
- Animal-welfare law and relevant codes of welfare.
- Health and safety requirements.
- Agrichemical and environmental controls.
- Aviation rules for drones.
- Biosecurity and traceability requirements.
- Consumer, export-market and product-quality claims.
- Employment and workplace-monitoring obligations.
- Intellectual property, confidentiality and contractual data rights.

This approach is flexible, but it also leaves vendors and agricultural businesses responsible for translating general principles into operating safeguards.

### Privacy obligations are becoming more relevant to farm AI

Farm AI often handles data that is not obviously personal: animal identifiers, employee activity, contractor records, geolocation, video, health observations and farm performance. Some of these datasets can become personal information when linked to identifiable workers, contractors, customers or landowners.

The Privacy Commissioner advises organisations to conduct a privacy assessment before using AI with personal information and warns that free or trial AI tools may not provide adequate safeguards. The new Information Privacy Principle 3A, which came into force on 1 May 2026, also strengthens obligations when personal information is collected indirectly. ([Privacy Commissioner guidance](https://www.privacy.org.nz/resources-and-learning/knowledge-base/view/641/)) ([IPP3A guidance](https://www.privacy.org.nz/assets/New-order/Resources-/Publications/Guidance-resources/AI-Guidance-Resources-/IPP3A-General-Information-Paper-A1150454.pdf)) ([privacy.org.nz](https://www.privacy.org.nz/resources-and-learning/knowledge-base/view/641/?utm_source=openai))

For agricultural businesses, practical controls should include clear vendor terms, access permissions, retention rules, human review, audit trails and an understanding of whether data may be used to train external models.

### Animal welfare remains the key test for virtual fencing

Virtual fencing creates a direct governance issue because software and wearable hardware influence animal movement through cues and, in some systems, aversive stimulation.

LIFT’s stated design principles include monitoring animal welfare, measuring environmental outcomes, retaining farmer control and reporting trade-offs. This is important because the relevant question is not simply whether a virtual boundary can contain animals. It is whether animals learn consistently, whether individual animals are identified when they do not respond, whether water and shelter remain accessible, and what happens during power, GPS, battery or communications failures.

The public evidence base is still developing. Company welfare charters and farmer accounts provide useful operational information, but they are not substitutes for independent, longitudinal assessment across different breeds, terrains, seasons and management systems.

### Data ownership and interoperability are becoming strategic issues

AI value increases when data from different systems can be combined. Yet farmers may face difficulty extracting, transferring or reusing data generated through vendor platforms.

The early-stage Atamai project is explicitly testing a farmer-controlled data aggregation model, initially focused on compliance and certification. Its developers argue that farmers should benefit more directly from data generated on their land. The tool is still being tested and is not evidence of a mature industry-wide data cooperative. ([Farmers Weekly on Atamai](https://www.farmersweekly.co.nz/technology/new-farm-data-tool-aims-to-give-farmers-greater-control/)) ([farmersweekly.co.nz](https://www.farmersweekly.co.nz/technology/new-farm-data-tool-aims-to-give-farmers-greater-control/?utm_source=openai))

Industry discussions also identify interoperability as a major barrier. Different machinery, sensor and software platforms can create vendor lock-in and prevent farmers from building a complete view of the farm. This issue is likely to become more important as AI assistants depend on access to multiple data sources. ([Farmers Weekly on interoperability](https://www.farmersweekly.co.nz/technology/farm-technology-industry-tackles-costly-data-compatibility-divide/)) ([farmersweekly.co.nz](https://www.farmersweekly.co.nz/technology/farm-technology-industry-tackles-costly-data-compatibility-divide/?utm_source=openai))

### Drone reform is an enabling policy, not yet an adoption result

The Government has announced a simpler future pathway for routine agricultural drone operations, including spraying, spreading fertiliser and distributing seed. The proposed changes are intended to reduce certification costs and delays, but they are scheduled for mid-2027 and the detailed rules remain to be designed.

Industry groups have raised concerns about training, competency, hazardous chemicals, terrain and regulator oversight. The policy may eventually support wider drone adoption, but the announcement itself is not evidence that AI-enabled agricultural drones are operating at scale in New Zealand.

## Case Studies

### Mav: from farm data to approved action

**Technology:** A conversational AI assistant connected to Halter’s livestock, pasture, mating and health data.

**Operating status:** In beta for New Zealand dairy farms on eligible Pro and Unlimited plans. Farmers can ask questions, receive scheduled reports and approve actions through the system. ([Halter](https://www.halterhq.com/en-nz/mav))

**Evidence status:** Halter reports more than 100,000 beta questions and has published farmer examples. Independent evaluation of accuracy, time savings, financial return and error rates is not yet available.

**Strategic significance:** Mav is an early example of agricultural AI moving from dashboards and alerts toward workflow orchestration. Its success will depend on whether farmers trust the recommendations, whether the underlying data is reliable and whether the system handles exceptions safely.

### Herd-i: computer vision for dairy herd health

**Technology:** In-shed cameras and machine-learning models that assess locomotion and body condition after milking.

**Operating status:** Herd-i reports approximately 130 farms and 145,000 cows monitored daily. The system is commercialised and operating in New Zealand, with a United States expansion under way. ([Herd-i](https://herd-i.com/herd-i-sponsors-nzdia))

**Evidence status:** Farmer reports suggest earlier identification of lameness and reduced workload. Company-published case-study results are encouraging, but broader independent evidence across farms remains limited.

**Strategic significance:** Herd-i shows why contained, repeatable environments are favourable for agricultural computer vision. The system addresses a defined observation problem and fits into an existing milking routine.

### Aimer Farming: pasture intelligence expanding toward beef

**Technology:** Smartphone pasture measurement, satellite imagery, predictive modelling, digital farm representations and automated grazing or supplement plans.

**Operating status:** Aimer reports more than 800 dairy-farm customers across three countries. A dedicated beef offering is planned for 2027. ([Aimer](https://www.aimer-farming.com/blog-articles/aimer-farming-raises-3-million-to-bring-pasture-tech-to-kiwi-beef-farmers-and-new-markets))

**Evidence status:** Commercial adoption is self-reported. The MPI-supported AI-agent project remains in development, and its public tracker does not yet show evidence of large-scale evaluated outcomes.

**Strategic significance:** Aimer’s model demonstrates the value of low-friction measurement, including smartphone use and offline capability. Its next challenge is whether the product can generalise across pasture types, regions and the different economic decisions of beef farms.

### LIFT: virtual fencing as a farm-system experiment

**Technology:** Virtual fencing, livestock monitoring, pasture management and system-level grazing changes.

**Operating status:** Nine commercial farms have been selected across New Zealand. Technology deployment and farm-system baselining are under way. ([Pāmu LIFT update](https://www.pamunewzealand.com/lift-programme-news/lift-programme-names-nine-farms-taking-virtual-fencing-from-planning-to-practice))

**Evidence status:** Early farmer observations are positive but anecdotal. The programme’s planned production, financial, environmental and practical reporting is more significant than any individual testimonial, but robust results have not yet been published.

**Strategic significance:** LIFT is designed to test where virtual fencing changes the economics and management of hill-country farms, rather than simply whether collars function.

### Hectre: internal fruit quality remains pre-commercial

**Technology:** Hyperspectral imaging and computer vision for detecting internal apple defects and quality characteristics.

**Operating status:** Research laboratory open in Auckland. Algorithm development is targeted for 2027 and commercial packhouse validation for 2028. ([University of Auckland](https://www.auckland.ac.nz/en/news/2026/11/02/new-hectre-lab-fruit-innovation.html))

**Evidence status:** Hectre’s external inspection products are commercial; the internal-analysis project remains a research and prototype programme.

**Strategic significance:** The project shows how New Zealand can use domestic horticulture and packhouse operations as a testbed for export-oriented food technology.

### Biosecurity AI: document automation under expert control

**Technology:** Generative AI to assist with preparing import health standards.

**Operating status:** A four-month pilot was announced in July 2026. The available public material does not yet establish whether the tool has moved into routine production use.

**Evidence status:** No public performance evaluation was identified.

**Strategic significance:** The project illustrates a relatively cautious public-sector pattern: use AI for document-intensive work while keeping expert officials responsible for final decisions.

## Trends

### 1. AI is moving from prediction toward action

The most important product shift is the move from measuring conditions to recommending or executing the next step. Halter’s Mav can connect farm data to approved changes. Aimer is developing decision support around pasture and feed. This is more valuable than another dashboard, but it also raises the standard for accuracy, explainability, permissions and human override.

### 2. Adoption is concentrated in data-rich, repeated workflows

AI is advancing fastest where:

- The same observation is made repeatedly.
- The operating environment is reasonably controlled.
- Data is generated as part of an existing workflow.
- The economic decision is clear.
- The user receives a specific next action.

This favours in-shed computer vision, pasture measurement, virtual fencing and packhouse inspection over broad, farm-wide “digital brain” claims.

### 3. Commercial scale is ahead of independent evidence

Halter, Herd-i and Aimer now report substantial operating footprints. Those figures show market activity, not necessarily net sector impact.

The most important missing evidence includes:

- Average return on investment across customers.
- Effects on labour requirements and labour quality.
- Reliability and downtime.
- Animal-welfare outcomes.
- Environmental effects.
- Differences between early adopters and ordinary farms.
- Distribution of benefits across farm sizes and regions.

The industry will become more credible as it publishes denominators, comparison groups, failure rates and negative results alongside successful case studies.

### 4. Reliability is becoming a competitive advantage

In agriculture, a model can be accurate while the product still fails commercially because a collar loses power, a camera is obstructed, a network drops out or an alert arrives too late.

Vendors are increasingly competing on service design: installation, support, connectivity, maintenance, data recovery and fallback procedures. This is particularly important as AI systems begin to influence animal movement, grazing plans, irrigation or chemical application.

### 5. Interoperability may determine who captures the value

The next generation of agricultural assistants will need to draw on farm maps, animal records, weather, pasture, machinery, environmental and financial information.

If these data remain trapped in separate platforms, the result will be fragmented assistants that each understand only part of the farm. If they can be combined under farmer-controlled permissions, AI may create more valuable whole-system insights.

This makes open interfaces, export rights, common standards and transparent vendor contracts strategically important, even though they are less visible than new model releases.

### 6. Physical AI is advancing faster than farm-wide adoption

The technical capability for computer vision, virtual fencing, sensing and autonomous machinery is improving. Adoption remains constrained by:

- Capital cost.
- Connectivity.
- Workforce capability.
- Safety and animal welfare.
- Integration with existing systems.
- Seasonal and geographic variation.
- The need for local servicing and support.

New Zealand’s varied landscapes make it a valuable test environment, but they also make it difficult to generalise results from one farm or region.

### 7. Export orientation remains central

Halter, Hectre, Herd-i and Aimer are using New Zealand as both a development environment and a reference market. The domestic sector benefits from access to locally developed tools, but companies also need international scale to support product development and investment.

This creates a tension. Products may be optimised for export-market growth and high-performing early adopters rather than for affordability, interoperability and simplicity across smaller or less-connected New Zealand farms.

## Outlook

Over the next two years, the most credible pathways for agricultural AI adoption are likely to be:

1. **Expansion of farm-specific assistants**  
   Mav and similar products will likely add more data sources, scheduled monitoring and approved workflow actions. The important test will be whether these systems reduce decision time without increasing error, dependency or data lock-in.

2. **Aimer’s entry into beef farming**  
   The planned 2027 beef product will test whether pasture intelligence can move beyond dairy’s established measurement routines and address beef-specific finishing, stocking and processor requirements.

3. **Evidence from LIFT**  
   LIFT should become the most important source of New Zealand-specific evidence on virtual fencing. Its value will depend on transparent reporting of costs, failures, animal responses, environmental results and differences between farms.

4. **Commercial validation of horticultural sensing**  
   Hectre’s June 2027 algorithm target and June 2028 packhouse-validation target should clarify whether internal-fruit AI can meet the accuracy and throughput requirements of export horticulture.

5. **Growth in livestock computer vision**  
   Herd-i’s expansion suggests that fixed-camera systems addressing defined animal-health observations may scale faster than more ambitious autonomous systems.

6. **More AI in biosecurity and compliance**  
   Document processing, pest surveillance, traceability and environmental reporting are likely to attract adoption because they have clear public and commercial value and can retain human decision-makers.

7. **Agricultural drone reform as a 2027 test**  
   If the proposed notification pathway is implemented with suitable training and safety requirements, it may lower the barrier to drone-based monitoring and application. Until then, the policy remains an announced reform rather than a deployment result.

8. **A sharper divide between prepared and unprepared businesses**  
   Farms with clean data, reliable connectivity, capable staff and a specific business problem will be better positioned to gain value. Businesses buying disconnected tools without a change plan are more likely to remain at the basic-adoption stage.

The largest unanswered question is distribution. AI may lift productivity substantially in data-rich, well-capitalised operations while leaving smaller farms and remote regions behind. Broad adoption will require extension, finance, interoperability, training and independent evaluation—not only more prototypes.

## Overall Assessment

AI in New Zealand agriculture is **operational in selected workflows, increasingly capable of taking action, and still far from sector-wide transformation**.

The strongest evidence is now in livestock and pastoral systems. Halter has reached substantial reported hardware scale and launched Mav as a farm-specific AI assistant. Herd-i has built a growing commercial deployment for cow-health monitoring. Aimer is expanding its pasture platform and preparing a beef offering. These systems demonstrate that agricultural AI can move beyond experimentation when it is attached to a repeated, economically important decision.

Horticulture has a strong development pipeline. Hectre’s laboratory is now operating, while research teams continue to develop crop scanning, soil-moisture and internal-quality systems. Most of this work remains in proof-of-concept, prototype or commercial-validation stages.

The public sector is also beginning to use AI in biosecurity and regulatory workflows, but the available evidence is still dominated by pilot announcements and policy intent. The national AI research platform remains strategically important but is not yet visible as a mature, agriculture-facing operating service.

The central correction to industry hype is therefore unchanged: **New Zealand can build globally ambitious agricultural AI while most farms remain basic users or non-users.** The next phase will be judged less by model capability than by reliability, data access, farmer control, animal welfare and independently credible evidence of value.

The technologies most likely to endure will be those that combine agricultural expertise with robust infrastructure, transparent governance, human oversight and measurable improvements in ordinary farm operations.