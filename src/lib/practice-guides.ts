// Original editorial guides. Official references were checked on 30 December 2026.
// Keep these server-side: the full guides are only needed on practice detail pages.
type GuideItem = { title: string; description: string };
type PracticeGuide = {
  overview: string;
  matters: GuideItem[];
  documents: string[];
  framework: string;
  stages: GuideItem[];
  faqs: { question: string; answer: string }[];
  sources: { title: string; url: string }[];
};

const act = (id: string) =>
  `https://indiacode.gov.in/server/api/core/bitstreams/${id}/content`;
const contractSource = {
  title: "Indian Contract Act, 1872 — India Code",
  url: act("e7571d39-11a7-4a2c-86e3-c515ae43e617"),
};

export const practiceGuides: Record<string, PracticeGuide> = {
  "civil-litigation": {
    overview:
      "A civil dispute often begins with a disagreement about money, property, an agreement or an obligation. The useful starting point is to separate the facts that can be supported by records from the points that are disputed. A review also identifies the remedy being sought, the parties who need to be involved and whether there are existing proceedings. These questions shape the discussion about negotiation, a formal response or court action.",
    matters: [
      {
        title: "Recovery and contractual disagreements",
        description:
          "Unpaid invoices, loans and alleged breaches require a review of the agreement, proof of performance, payment history and correspondence. An amount being claimed should be supported by a clear calculation and the records behind it.",
      },
      {
        title: "Property, possession and protection of rights",
        description:
          "Disputes about possession, interference with property or competing claims need a careful account of ownership and occupation. An injunction or other interim request is considered against the particular facts, rather than treated as an automatic remedy.",
      },
      {
        title: "Responding to an existing case",
        description:
          "A summons, written claim or court order should be reviewed together with the entire case history. The response may involve answering allegations, identifying missing parties or records, and understanding the next listed step.",
      },
    ],
    documents: [
      "Agreements, invoices, receipts and bank payment records",
      "Notices and correspondence, including proof of delivery",
      "A dated timeline and the names of everyone involved",
      "Existing pleadings, summons, orders and hearing information",
      "A calculation of the amount or a description of the relief sought",
    ],
    framework:
      "The Code of Civil Procedure, 1908 provides the general procedural framework for civil courts. Jurisdiction, limitation, court fees and any special legislation must also be considered. A legal notice, settlement discussion or suit is not interchangeable: the appropriate route depends on the claim and the remedy. Interim applications, evidence, a judgment and enforcement can involve distinct questions and stages.",
    stages: [
      {
        title: "Assess the claim and the records",
        description:
          "Review the chronology, agreement and available evidence. Identify what is admitted, what is disputed, the intended relief and any dates requiring immediate attention.",
      },
      {
        title: "Consider response and resolution routes",
        description:
          "Discuss whether correspondence, negotiation or a formal proceeding fits the situation. If a court process is proposed, confirm the forum, documents, scope of work and next procedural steps.",
      },
      {
        title: "Prepare for the next stage",
        description:
          "Where engaged, organise the response, supporting documents and hearing requirements. Any later evidence, appeal or enforcement work should be discussed as part of the agreed engagement.",
      },
    ],
    faqs: [
      {
        question: "Does every civil dispute need a court case?",
        answer:
          "No. Some matters can be discussed or resolved through a negotiated arrangement. A review should consider whether a court remedy is needed, whether settlement is realistic and how a proposed agreement would be recorded.",
      },
      {
        question: "Can an old payment claim still be pursued?",
        answer:
          "That needs a review of the relevant dates, the nature of the claim and any acknowledgments or payments. Bring the complete history; a general website description cannot establish whether a particular claim is within time.",
      },
      {
        question: "What if I have already received a summons?",
        answer:
          "Keep the complete papers and note the date of receipt and the hearing details. Contact the firm promptly so that the current stage and the response requirements can be considered.",
      },
    ],
    sources: [
      {
        title: "Code of Civil Procedure, 1908 — India Code",
        url: act("fc9dad3f-97a9-4216-843b-934665693468"),
      },
    ],
  },
  "criminal-law": {
    overview:
      "Criminal law enquiries can arise at very different points: an initial complaint, contact from the police, a summons, an application concerning bail or a pending trial. The person's position in the matter and the current procedural stage both matter. A useful consultation sets out the allegation, what has happened so far and what documents have been received. This helps identify the immediate question without assuming guilt, innocence or an eventual result.",
    matters: [
      {
        title: "Complaints, allegations and police communications",
        description:
          "An initial review can organise the complaint, available records and the sequence of events. The discussion should identify who has contacted you, the capacity in which you are involved and whether any appearance or response has been requested.",
      },
      {
        title: "Arrest, custody and bail-related questions",
        description:
          "These enquiries require attention to the precise allegations, existing orders and the person's circumstances. The appropriate application and forum need a case-specific assessment; a general discussion cannot assure release or predict the court's decision.",
      },
      {
        title: "Court proceedings and defence preparation",
        description:
          "Existing case papers help identify the stage of proceedings, material relied upon and questions for response. Evidence preparation includes organising authentic documents and identifying relevant witnesses, without altering records or influencing anyone's account.",
      },
    ],
    documents: [
      "Complaint or FIR details, if available",
      "Notices, summons and police communications",
      "Bail applications, orders and other court papers",
      "A factual chronology and relevant messages or transaction records",
      "Details of the next appearance and any conditions already imposed",
    ],
    framework:
      "The Bharatiya Nagarik Suraksha Sanhita, 2023 is a central criminal procedure framework. The alleged conduct, the dates involved, transitional provisions and any special law affect which provisions require consideration. A complaint, investigation, bail question, trial and appeal have different purposes. The actual papers must be reviewed before advising on a response or an available application.",
    stages: [
      {
        title: "Identify the immediate procedural position",
        description:
          "Establish whether the enquiry concerns a complaint, an investigation, custody or an existing case. Review notices and orders first, particularly where attendance or compliance has been requested.",
      },
      {
        title: "Review the allegations and supporting material",
        description:
          "Prepare a clear account of events and organise the documents relevant to it. Discuss what further information is needed and the proposed scope of any professional assistance.",
      },
      {
        title: "Plan the appropriate response",
        description:
          "Where representation is agreed, consider the relevant application, reply or hearing preparation. Keep a record of court directions and discuss any subsequent stage separately.",
      },
    ],
    faqs: [
      {
        question: "Can the same advice apply to every police notice?",
        answer:
          "No. The issuing authority, legal provision, requested action and date all need to be read. Share the complete notice through a channel agreed with the firm, rather than relying on a description of its heading.",
      },
      {
        question: "Can bail or a particular result be guaranteed?",
        answer:
          "No. Such decisions depend on the facts, applicable law and the court's assessment. A consultation can clarify the relevant questions and the proposed process, but cannot promise an outcome.",
      },
      {
        question: "What should I bring if a case is already pending?",
        answer:
          "Bring the available complaint, case papers, previous applications and orders, along with the next hearing information. Explain any earlier representation so that the procedural history can be understood.",
      },
    ],
    sources: [
      {
        title: "Bharatiya Nagarik Suraksha Sanhita, 2023 — India Code",
        url: act("73f93470-5f6a-4f0f-bc23-1309e32b9554"),
      },
    ],
  },
  "family-matrimonial": {
    overview:
      "Family disputes can involve emotional, financial and practical questions at the same time. A first discussion should identify the immediate priorities, the family circumstances and any proceedings already underway. The applicable personal or statutory law and the nature of the relationship require separate consideration. A measured review can help organise questions about separation, support, children, property arrangements and whether a negotiated resolution is possible.",
    matters: [
      {
        title: "Marriage, separation and matrimonial proceedings",
        description:
          "The discussion may concern a proposed separation, an existing petition or the terms of a possible settlement. The relevant dates, registration records and applicable marriage law help identify what needs to be reviewed before any procedural route is suggested.",
      },
      {
        title: "Financial support and practical arrangements",
        description:
          "Questions about maintenance and household expenses require an accurate picture of income, needs, dependants and existing arrangements. Prepare records supporting the position being described, including any previous agreement or order.",
      },
      {
        title: "Children and family settlement discussions",
        description:
          "Where children are involved, explain current living arrangements, schooling, care responsibilities and any concerns requiring attention. Proposed arrangements need careful consideration of the child's welfare and the circumstances, rather than a standard formula.",
      },
    ],
    documents: [
      "Marriage and identity records relevant to the enquiry",
      "A timeline of the relationship and important events",
      "Income, expense and financial support records",
      "Existing petitions, notices, orders or settlement drafts",
      "Relevant child-related arrangements and communications",
    ],
    framework:
      "The Family Courts Act, 1984 provides a framework for family courts and includes settlement-related functions. The substantive rights and remedies can depend on the applicable marriage or personal law and the particular relief sought. Related proceedings may raise different issues and should be disclosed during a consultation. Privacy and the appropriate way to share family records should be discussed before documents are sent.",
    stages: [
      {
        title: "Understand the priorities and existing arrangements",
        description:
          "Discuss the family background, immediate practical concerns and any existing orders. Identify what needs attention now and what information is required for a fuller review.",
      },
      {
        title: "Review options and proposed terms",
        description:
          "Consider the relevant documents and whether dialogue, a settlement discussion or a court process fits the circumstances. Any proposed terms should be clear about responsibilities and implementation.",
      },
      {
        title: "Prepare the agreed next step",
        description:
          "If an engagement is agreed, define the work needed for the particular application, response or settlement document. Additional proceedings and later changes in circumstances require separate consideration.",
      },
    ],
    faqs: [
      {
        question: "Is every matrimonial matter handled through the same law?",
        answer:
          "No. The nature of the marriage, applicable personal or statutory law and the relief requested can make a difference. Bring the relevant records so that the appropriate framework can be identified.",
      },
      {
        question: "Can a settlement be discussed before filing?",
        answer:
          "A settlement discussion may be appropriate in some circumstances. Its suitability depends on the issues, the parties' willingness and any immediate concerns. Proposed arrangements should be reviewed before they are signed or acted upon.",
      },
      {
        question: "Should I send all private family records immediately?",
        answer:
          "Start with a brief description and an inventory of what you hold. Confirm a suitable way to share sensitive material with the firm and explain whether there are existing proceedings or urgent dates.",
      },
    ],
    sources: [
      {
        title: "Family Courts Act, 1984 — India Code",
        url: act("e607523d-70f1-479e-be78-5fb76ab693fb"),
      },
    ],
  },
  "property-real-estate": {
    overview:
      "Property enquiries require a clear understanding of both the documents and the physical circumstances. The person shown in a record, the person in possession and the person proposing a transaction may not be the same. A review should identify the property precisely, the claimed chain of ownership and the purpose of the enquiry. Buying, selling, letting, inheriting and disputing possession each raise different questions and may require different records.",
    matters: [
      {
        title: "Title records and proposed transactions",
        description:
          "A review may identify the documents supporting a proposed seller's interest, gaps in the chain and questions for further verification. Copies of a deed or an online entry should be assessed in context; neither substitutes for a complete examination of the transaction.",
      },
      {
        title: "Sale, lease and occupancy arrangements",
        description:
          "Draft terms need to reflect the property, payment structure, possession, responsibilities and intended use. Explain what has already been agreed, whether a deposit has been paid and when signing or handover is proposed.",
      },
      {
        title: "Possession, co-ownership and project disputes",
        description:
          "Boundary concerns, competing interests, occupation and delayed handover require an accurate factual record. Agreements, site information, payment history and any existing proceedings help identify the questions and the possible forum for review.",
      },
    ],
    documents: [
      "Sale deeds, conveyances and the earlier title documents available",
      "Property description, site plan and relevant official records",
      "Agreements, allotment papers, lease deeds and payment receipts",
      "Possession, handover and project-related correspondence",
      "Existing notices, litigation records or proposed transaction drafts",
    ],
    framework:
      "The Transfer of Property Act, 1882 and the Registration Act, 1908 are important parts of the property documentation framework. State requirements, stamp duty, local records and transaction-specific laws may also matter. Whether a document requires registration and what an entry proves are separate questions. A review should identify which checks and documents are required for the particular property and transaction.",
    stages: [
      {
        title: "Identify the property and the document chain",
        description:
          "Prepare the complete address, description and available ownership records. Separate originals from copies and list missing documents, inconsistencies or claims made by others.",
      },
      {
        title: "Review the proposed transaction or disagreement",
        description:
          "Explain the intended use, payment and possession arrangements or the issue in dispute. Discuss the scope of any record verification, drafting or dispute-related assistance before proceeding.",
      },
      {
        title: "Document the agreed course",
        description:
          "Where engaged, prepare or review the relevant agreement, response or proceeding. Registration, official searches, site verification and representation should be addressed expressly where required.",
      },
    ],
    faqs: [
      {
        question: "Is a single property document enough to confirm ownership?",
        answer:
          "A review normally needs the document's context and the supporting chain of records. The property, transaction history and any competing claims must be understood before a view is taken on the particular enquiry.",
      },
      {
        question: "Can a draft agreement be reviewed before I pay a deposit?",
        answer:
          "A proposed agreement can be a useful starting point for a consultation. Explain the payment deadline and what has already been agreed so that the scope and availability of a review can be discussed.",
      },
      {
        question: "Are all property disagreements handled by one forum?",
        answer:
          "No. The parties, the relief, the agreement and any special statutory framework may affect the appropriate route. Existing proceedings should be disclosed to avoid considering the enquiry in isolation.",
      },
    ],
    sources: [
      {
        title: "Transfer of Property Act, 1882 — India Code",
        url: act("df9f8770-4efe-4cf9-85ba-1ea884649679"),
      },
      {
        title: "Registration Act, 1908 — India Code",
        url: act("68fce2b6-753d-4b78-8552-27a40a4336fe"),
      },
    ],
  },
  "corporate-commercial": {
    overview:
      "Commercial advice starts with the business arrangement the documents are intended to support. A transaction may involve a company, partnership, individual business owner or several connected entities. Identifying the parties, the commercial objective and the authority to make commitments helps focus the review. The work may concern a proposed contract, the operation of an existing arrangement or a disagreement about performance, payment or control.",
    matters: [
      {
        title: "Business contracts and operating relationships",
        description:
          "Supply, services, distribution and collaboration arrangements should explain what is being promised and how performance will be measured. The review can identify unclear payment terms, dependencies, delivery expectations and the proposed approach to a disagreement.",
      },
      {
        title: "Company records and internal arrangements",
        description:
          "The legal identity of a business, its constitutional records and the authority of the people acting for it can affect a proposed transaction. Shareholder, director and management-related questions should be supported by the relevant company documents and decisions.",
      },
      {
        title: "Commercial defaults and exit discussions",
        description:
          "When an arrangement breaks down, the complete contract and performance history matter. A review considers notices, outstanding obligations, records of delivery and any proposed settlement or exit terms before a response is agreed.",
      },
    ],
    documents: [
      "Company or entity particulars and relevant constitutional documents",
      "Executed agreements, schedules, amendments and current drafts",
      "Authorisations and decisions relevant to the transaction",
      "Invoices, accounts, delivery records and payment correspondence",
      "A summary of the commercial objective and the points requiring review",
    ],
    framework:
      "The Companies Act, 2013 addresses company-related matters, while the Indian Contract Act, 1872 is relevant to contractual obligations. Other requirements depend on the entity, sector and transaction. A company filing, a contractual review and a commercial dispute involve different tasks. Regulatory, tax, accounting or secretarial work should be identified and allocated expressly rather than assumed to be part of a general consultation.",
    stages: [
      {
        title: "Map the parties and the commercial objective",
        description:
          "Explain the transaction, who will sign and what the business needs to achieve. Identify deadlines, dependencies and the current version of the documents.",
      },
      {
        title: "Review obligations and points of exposure",
        description:
          "Discuss the scope for reviewing authority, deliverables, payment, confidentiality, liability and exit. Distinguish a legal issue from a commercial decision that needs the parties' instructions.",
      },
      {
        title: "Record decisions and next steps",
        description:
          "Where agreed, prepare comments, revisions or a response and track what remains unresolved. Confirm whether negotiation, execution support, filings or dispute work is included in the engagement.",
      },
    ],
    faqs: [
      {
        question:
          "Can the firm review an agreement prepared by the other party?",
        answer:
          "The complete draft, its schedules and the transaction background provide a starting point. Explain which terms are already agreed and which can still be discussed so that a useful review can be scoped.",
      },
      {
        question: "Is a company's name enough for a transaction review?",
        answer:
          "The correct legal entity, relevant records and the authority of the signatory may need checking. Group names and trading names should be distinguished from the party that will actually undertake the obligations.",
      },
      {
        question:
          "Does a contract review include every business compliance task?",
        answer:
          "No. The agreed scope should identify the documents and issues covered. Tax, accounting, sector-specific approvals and company filings may need separate work or coordination with the relevant professional.",
      },
    ],
    sources: [
      {
        title: "Companies Act, 2013 — India Code",
        url: act("579357a9-5272-415e-aa81-805ba32219a0"),
      },
      contractSource,
    ],
  },
  "consumer-law": {
    overview:
      "A consumer enquiry often starts with a product or service that did not match what was promised. A useful review identifies the purchase, the representation made, the concern and the steps already taken with the supplier. It also considers the purpose of the transaction and the relief sought. Organised records help distinguish a service request from a dispute requiring a formal legal response.",
    matters: [
      {
        title: "Defective goods and service-related concerns",
        description:
          "Invoices, warranty terms, service records and photographs can help explain a fault or a failure of service. Describe when the problem appeared, how it affected use and whether an inspection, repair or replacement has already been attempted.",
      },
      {
        title: "Refunds, cancellations and disputed representations",
        description:
          "The advertised terms, booking confirmation, refund policy and payment history should be considered together. Keep the material that was visible when the decision to purchase was made, as well as later communications.",
      },
      {
        title: "Responding to a complaint or a formal proceeding",
        description:
          "A business receiving a consumer complaint should organise the transaction and service history, the allegations and the response already provided. A review needs the complete papers and the current stage, rather than an isolated excerpt.",
      },
    ],
    documents: [
      "Invoice, order confirmation and proof of payment",
      "Warranty, service agreement and terms supplied at purchase",
      "Advertisements, descriptions and dated screenshots relevant to the promise",
      "Complaint numbers, responses, repair reports and correspondence",
      "A clear account of the loss and the remedy being requested",
    ],
    framework:
      "The Consumer Protection Act, 2019 covers consumer protection and the redress of eligible consumer disputes. Whether the purchaser qualifies as a consumer, the proper commission, the nature of the claim and the applicable time requirements need review. A refund, repair, replacement or compensation is not automatic simply because a complaint has been made. The requested remedy should be supported by the transaction and the evidence.",
    stages: [
      {
        title: "Organise the transaction and complaint history",
        description:
          "List the purchase date, problem, communications and attempts to resolve it. Identify the actual seller or service provider and what remedy is being requested.",
      },
      {
        title: "Consider the response and the appropriate route",
        description:
          "Review the terms, supporting records and any existing process. Discuss whether further correspondence or a formal complaint is appropriate to the circumstances.",
      },
      {
        title: "Prepare the agreed documentation",
        description:
          "If engaged, organise the complaint or response and the supporting record. Keep subsequent communications and orders together so that the matter's progress can be reviewed accurately.",
      },
    ],
    faqs: [
      {
        question: "Is every business purchase a consumer matter?",
        answer:
          "No. The purpose and circumstances of the purchase can affect whether the consumer protection framework applies. Describe how the goods or service were intended to be used and who purchased them.",
      },
      {
        question: "Should I keep the supplier's complaint reference numbers?",
        answer:
          "Yes. These help connect the transaction with earlier attempts at resolution. Keep the actual responses and supporting records as well as the reference numbers.",
      },
      {
        question: "Can I claim a particular amount without supporting records?",
        answer:
          "The requested relief needs to be explained and supported. Prepare the payment history, the nature of the concern and the basis for any loss being claimed so they can be considered together.",
      },
    ],
    sources: [
      {
        title: "Consumer Protection Act, 2019 — India Code",
        url: act("0fafbf84-a511-49f7-a923-9bc4f5c54e68"),
      },
    ],
  },
  "employment-labour": {
    overview:
      "Workplace matters need an accurate picture of the relationship as well as the documents. Job responsibilities, the employer's legal identity, the place of work and the terms actually followed can all matter. A first discussion may concern a proposed employment agreement, unpaid amounts, disciplinary action, an exit or a workplace complaint. Identifying the immediate issue helps determine what records and legal framework require closer consideration.",
    matters: [
      {
        title: "Employment terms and workplace documentation",
        description:
          "Appointment letters, policies and changes to terms should be read with the actual work arrangement. Explain the role, remuneration structure, reporting position and any verbal commitments that are relevant to the enquiry.",
      },
      {
        title: "Wages, benefits and separation-related concerns",
        description:
          "Unpaid salary, deductions, benefits and final settlement questions require a clear calculation and supporting records. Where employment has ended or notice has been given, provide the complete communication and the proposed last working date.",
      },
      {
        title: "Disciplinary and workplace disputes",
        description:
          "A review of a show-cause notice, internal complaint or disciplinary process needs the allegations, relevant policy and response history. Explain whether a reply, meeting or other step is already scheduled.",
      },
    ],
    documents: [
      "Appointment letter, contract and any amendments",
      "Relevant workplace policies and job responsibilities",
      "Payslips, attendance, payment and benefit records",
      "Notices, disciplinary papers, resignation or termination communications",
      "A chronology and the calculation of any outstanding amount",
    ],
    framework:
      "Wage, industrial relations, social security and workplace safety questions may involve the Labour Codes and the relevant central or state rules. The person's role, the establishment, location, dates and transitional arrangements require attention. A contractual employee, a worker for a particular statutory purpose and an independent contractor cannot be treated as identical without reviewing the actual circumstances.",
    stages: [
      {
        title: "Identify the work relationship and concern",
        description:
          "Clarify who the employer is, what work is performed and which decision or payment is disputed. Separate the contractual terms from the practice being followed.",
      },
      {
        title: "Review the records and applicable requirements",
        description:
          "Consider the agreement, policy, payment history and relevant communications. Identify the authority or procedure that may apply before settling on a proposed response.",
      },
      {
        title: "Prepare a proportionate next step",
        description:
          "Where engaged, discuss the appropriate representation, reply, claim or proposed arrangement. Settlement, internal proceedings and an external dispute process may require different preparation.",
      },
    ],
    faqs: [
      {
        question: "Does the same law apply to every workplace position?",
        answer:
          "No. The duties actually performed, the establishment and the applicable statutory definitions can matter. Explain the working arrangement rather than relying only on the job title.",
      },
      {
        question: "What helps explain an unpaid salary or settlement claim?",
        answer:
          "A month-by-month calculation, payslips, bank entries and relevant correspondence are useful. Distinguish salary, reimbursements and other components, and identify amounts already paid.",
      },
      {
        question: "Can a notice from my employer be reviewed before I respond?",
        answer:
          "Share the complete notice through an agreed channel and identify the reply date. The relevant policy, background and earlier communications may be needed to scope a review.",
      },
    ],
    sources: [
      {
        title:
          "Labour Codes implementation — Ministry of Labour & Employment / PIB",
        url: "https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2192463",
      },
    ],
  },
  "intellectual-property": {
    overview:
      "An intellectual property enquiry starts by identifying the asset: a name, logo, original work, design, invention or business material. Ownership, use and registration are different questions, so the available records should explain who created the material and how it has been used. A review may concern a proposed brand, a commercial agreement or an allegation that someone is using protected material without permission.",
    matters: [
      {
        title: "Brands, names and registration-related questions",
        description:
          "Proposed marks and existing brands should be reviewed with the goods or services involved and their use history. Explain any searches, applications, objections or third-party communications already received. An application should not be treated as a promise of registration.",
      },
      {
        title: "Creative work and ownership records",
        description:
          "For writing, artwork, software or other original material, identify the creator, creation history and contractual arrangements. Employment, commissioned work and collaboration records can affect the questions that need consideration.",
      },
      {
        title: "Licensing and alleged unauthorised use",
        description:
          "A licence or assignment should identify the asset and the rights the parties intend to grant. Where use by another party is disputed, preserve dated examples, the relevant platform details and any earlier permissions or agreements.",
      },
    ],
    documents: [
      "Examples of the mark, work, design or material involved",
      "Creation records, versions and evidence of first or ongoing use",
      "Applications, registration certificates and registry communications",
      "Employment, commissioning, licensing or assignment agreements",
      "Dated examples of disputed use and related correspondence",
    ],
    framework:
      "Trade marks, copyright, patents and designs protect different kinds of subject matter and involve different requirements. IP India's official resources distinguish their application and registry processes. A company name, domain name or social media account is not itself a complete assessment of intellectual property rights. The material, ownership history, territory and intended use need to be identified before a filing or dispute strategy is discussed.",
    stages: [
      {
        title: "Identify the asset and the rights history",
        description:
          "Establish what is involved, who created or owns it and what records support that account. Describe any registrations, searches or previous arrangements.",
      },
      {
        title: "Consider the filing, agreement or dispute question",
        description:
          "Explain the intended commercial use and the issue requiring review. Discuss whether a registry process, a contractual document or a response to alleged use needs to be scoped.",
      },
      {
        title: "Prepare the agreed material",
        description:
          "Where the work is agreed, organise the necessary instructions and documents. Searches, filings, responses and enforcement are distinct tasks and should be included expressly if required.",
      },
    ],
    faqs: [
      {
        question: "Does owning a domain name settle a trade mark dispute?",
        answer:
          "Not on its own. The mark, relevant goods or services, use history and the parties' rights need consideration. Bring domain records alongside the actual brand and any registry or contractual documents.",
      },
      {
        question: "Are copyright and trade mark questions interchangeable?",
        answer:
          "No. They address different subject matter and legal questions. Explain whether the concern is about an original work, brand identity, a registered right or the terms on which material has been used.",
      },
      {
        question:
          "Can an application or an objection response be guaranteed to succeed?",
        answer:
          "No. Registry decisions and dispute outcomes depend on the applicable requirements and the material considered. The firm can discuss the proposed work and records needed without assuring a result.",
      },
    ],
    sources: [
      {
        title:
          "Trade marks, patents, designs and copyright resources — IP India",
        url: "https://ipindia.gov.in/",
      },
    ],
  },
  "arbitration-dispute-resolution": {
    overview:
      "A disagreement does not always call for the same process. Parties may be considering negotiation, a mediated discussion, arbitration under an agreement or a court-related step. The starting point is to understand the dispute clause, the relationship between the parties and what has already happened. A useful review separates the commercial objective from procedural requirements, and identifies what a workable resolution would need to address.",
    matters: [
      {
        title: "Dispute clauses and notices",
        description:
          "The whole agreement should be reviewed, including amendments and incorporated terms. A clause may raise questions about the process, place, institution, appointment mechanism or prior steps, so an isolated quotation is rarely enough.",
      },
      {
        title: "Negotiation and settlement documentation",
        description:
          "A proposed settlement needs clarity about payment, performance, releases and what happens to existing proceedings. Explain the points agreed in principle, what remains open and whether anyone else must participate or give approval.",
      },
      {
        title: "Arbitration preparation and related proceedings",
        description:
          "Claims, responses, evidence and procedural directions require an organised record. Questions about interim protection, an award or later enforcement need to be considered against the particular agreement, stage and documents.",
      },
    ],
    documents: [
      "The signed agreement, dispute clause, schedules and amendments",
      "Dispute notices and proof of delivery or response",
      "A chronology, claim calculation and performance records",
      "Appointment communications, procedural directions and any award",
      "Settlement proposals and details of related court proceedings",
    ],
    framework:
      "The Arbitration and Conciliation Act, 1996 is a central reference for arbitration-related questions. Arbitration, negotiation and mediation are different processes; their suitability should not be assumed from their labels. The agreement, applicable law and procedural history affect the available route. A private resolution process does not remove the need to review authority, evidence, costs and enforceability.",
    stages: [
      {
        title: "Read the agreement and define the dispute",
        description:
          "Identify the contractual relationship, the issues in disagreement and the outcome the parties want to explore. Review any notices and procedural steps already taken.",
      },
      {
        title: "Choose the proposed route and scope",
        description:
          "Discuss whether a negotiated process, an arbitration-related step or another response is suitable. Clarify the forum, instructions, work to be undertaken and expected preparation.",
      },
      {
        title: "Prepare the response or resolution document",
        description:
          "Where engaged, organise the claim, reply, evidence or settlement terms. A later challenge, court application or enforcement question should be reviewed against the actual resulting documents.",
      },
    ],
    faqs: [
      {
        question: "Can I assume every dispute must go to arbitration?",
        answer:
          "No. The dispute clause, the nature of the issue and the applicable requirements need consideration. A review should also identify any proceedings or notices already affecting the matter.",
      },
      {
        question: "Can parties discuss settlement while a case is pending?",
        answer:
          "Settlement may be considered in appropriate circumstances, but its scope and effect need review. The terms should address the dispute and any steps required in existing proceedings.",
      },
      {
        question: "Does an award automatically resolve every practical issue?",
        answer:
          "An award may leave questions about compliance, available remedies or enforcement that need separate review. Keep the complete award and procedural history, and identify the date it was received.",
      },
    ],
    sources: [
      {
        title: "Arbitration and Conciliation Act, 1996 — India Code",
        url: act("c368a901-3738-47f6-acb8-9885147945ec"),
      },
    ],
  },
  "cyber-law": {
    overview:
      "Digital incidents can involve a financial transaction, an account, electronic communications, business information or an allegation about online conduct. A first discussion should identify the platforms involved, what happened and what records still exist. A legal consultation and an immediate report to the relevant authority have different purposes. Organising the account and preserving authentic records can help a later review of the legal issues and the response already made.",
    matters: [
      {
        title: "Online fraud and transaction-related incidents",
        description:
          "Prepare the transaction references, account or platform details and the communication connected with the incident. Explain whether the bank, payment provider, platform or an authority has already been contacted, and keep the reference numbers and actual responses.",
      },
      {
        title: "Account misuse and disputed online communications",
        description:
          "A review may concern impersonation, unwanted communications, disputed publications or unauthorised access allegations. The identity of the account, dates, original messages and the context in which material appeared can all matter.",
      },
      {
        title: "Electronic records and digital business arrangements",
        description:
          "Electronic agreements, platform terms and communications can raise questions about obligations and proof. Preserve the source files and the surrounding conversation rather than providing only a cropped image with no context.",
      },
    ],
    documents: [
      "A timeline with the platform, account identifiers and relevant URLs",
      "Transaction references, bank records and payment confirmations",
      "Original emails, messages and available platform notifications",
      "Dated screenshots and the source records they illustrate",
      "Complaint acknowledgments, notices and existing court papers",
    ],
    framework:
      "The Information Technology Act, 2000 addresses electronic records and related legal matters. Other criminal, contractual or evidentiary rules may also be relevant to a particular incident. The applicable provisions depend on the conduct, dates and records. For immediate reporting, the Ministry of Home Affairs identifies the National Cyber Crime Reporting Portal; a request to the firm is not a report to that portal or to the police.",
    stages: [
      {
        title: "Identify the incident and immediate reporting history",
        description:
          "Set out what happened, what accounts or transactions are involved and what action has already been taken. Do not include passwords, PINs or one-time codes in a consultation request.",
      },
      {
        title: "Organise authentic electronic material",
        description:
          "Keep the originals available and identify their source. Discuss an appropriate way to share relevant material, especially where it contains private communications or another person's information.",
      },
      {
        title: "Review the legal response",
        description:
          "Where assistance is agreed, consider the available records and whether a complaint, reply, contractual response or other step requires preparation. The legal scope should be distinguished from technical investigation or account recovery.",
      },
    ],
    faqs: [
      {
        question:
          "Does submitting the website form register a cybercrime report?",
        answer:
          "No. It opens a consultation request to the firm on WhatsApp. Reporting to a bank, platform, police or the official reporting portal is a separate action and should not be assumed to have happened through this website.",
      },
      {
        question: "Are screenshots the only records I should retain?",
        answer:
          "No. Keep the original messages, emails, transaction records and relevant URLs where available. Screenshots can help explain the event, but the source and surrounding context may also be needed.",
      },
      {
        question: "Should I share my password to explain an account problem?",
        answer:
          "No. Describe the issue without sending passwords, PINs or one-time codes. Agree on a suitable way to share the relevant documents before disclosing sensitive account information.",
      },
    ],
    sources: [
      {
        title: "Information Technology Act, 2000 — India Code",
        url: act("770a7d02-48f2-4274-bab9-10d0f48ee264"),
      },
      {
        title:
          "National Cyber Crime Reporting Portal — Ministry of Home Affairs reference",
        url: "https://mha.gov.in/files/documents/Advisory_ws.pdf",
      },
    ],
  },
  "wills-succession": {
    overview:
      "Succession enquiries may concern planning for the future or dealing with an estate after a death. These are different situations and can require different information. A useful discussion identifies the people involved, the property or financial assets, any existing will and the purpose for which a document or court order is being sought. Family circumstances and the applicable personal or statutory law require attention before a proposed route is discussed.",
    matters: [
      {
        title: "Preparing or reviewing testamentary wishes",
        description:
          "Instructions should identify the property, intended beneficiaries and the practical arrangements the person wants considered. Existing wills, later changes and any questions about ownership or family circumstances should be disclosed rather than left outside the review.",
      },
      {
        title: "Estate documents and administration enquiries",
        description:
          "After a death, identify the assets, available records and the institution requesting documentation. Questions about a will, probate, letters of administration or a succession certificate serve different purposes and should not be treated as interchangeable.",
      },
      {
        title: "Inheritance-related disagreements",
        description:
          "A review may involve competing documents, uncertainty about the estate or disagreement between family members. Keep the available originals safe and prepare the family background, property history and any existing proceedings.",
      },
    ],
    documents: [
      "Existing will, codicil or other estate-related documents, if any",
      "A family outline and details of the people concerned",
      "Property, account, investment and relevant liability records",
      "Death certificate and institutional correspondence where applicable",
      "Existing notices, applications, orders or competing claims",
    ],
    framework:
      "The Indian Succession Act, 1925 is an important reference for testamentary and intestate succession, but its application is not identical for every person or asset. Personal law and the circumstances may also matter. A will, a succession certificate and an administration-related order have different functions. The document required should be identified from the actual estate, purpose and current legal position.",
    stages: [
      {
        title: "Clarify whether the enquiry concerns planning or an estate",
        description:
          "Identify the purpose, family circumstances and the documents already held. Explain who is giving instructions and what property or institutional requirement is involved.",
      },
      {
        title: "Review the records and the proposed route",
        description:
          "Consider ownership, existing instruments and any competing claims. Discuss which drafting, document review or proceeding is proposed, rather than selecting a document solely by its name.",
      },
      {
        title: "Prepare and review the agreed documents",
        description:
          "Where engaged, organise instructions and supporting records for the identified task. Execution requirements, institutional follow-up and any later dispute or court work should be addressed expressly.",
      },
    ],
    faqs: [
      {
        question: "Does one succession rule apply to every family?",
        answer:
          "No. The applicable personal or statutory framework, property and circumstances can differ. A consultation should identify those facts before considering the appropriate document or proceeding.",
      },
      {
        question: "Are a will and a succession certificate the same thing?",
        answer:
          "No. They perform different functions. Explain whether the issue is future planning, an existing estate, access to particular assets or a requirement raised by a bank or another institution.",
      },
      {
        question:
          "Should an existing will be disclosed when seeking a new draft?",
        answer:
          "Yes. Existing wills and related documents are important background. Explain what has changed and what instructions are now intended so the relationship between the documents can be considered.",
      },
    ],
    sources: [
      {
        title: "Indian Succession Act, 1925 — India Code",
        url: act("41509b2e-8cd2-4c49-ade6-828777492d8c"),
      },
    ],
  },
  "legal-drafting": {
    overview:
      "A legal document should express the parties' actual instructions and the purpose of the arrangement. Starting with a generic format can leave important questions unanswered: who is undertaking the obligation, what must happen, how payment will work and what follows if circumstances change. A structured drafting discussion begins with the transaction and the facts, then identifies the documents, revisions and execution-related questions that need to be included in the agreed work.",
    matters: [
      {
        title: "Agreements and transaction documents",
        description:
          "The instructions should explain the deliverables, responsibilities, payment and intended duration. Related schedules and earlier agreements need to be considered so that the document is consistent with the arrangement it is meant to record.",
      },
      {
        title: "Notices, replies and formal correspondence",
        description:
          "A notice or reply needs an accurate factual account, the relevant documents and a clear purpose. Explain whether it responds to an allegation, seeks performance or records a position, and identify any existing proceedings.",
      },
      {
        title: "Reviewing and revising an existing draft",
        description:
          "A review should distinguish wording that is unclear from a commercial or factual point on which instructions are still needed. Keep the full draft, attachments and version history available rather than circulating disconnected clauses.",
      },
    ],
    documents: [
      "A clear written summary of the document's purpose",
      "Correct names, capacities and particulars of the parties",
      "Existing agreements, notices and relevant supporting records",
      "Commercial terms, amounts, responsibilities and intended dates",
      "The complete draft, schedules and a record of proposed changes",
    ],
    framework:
      "The Indian Contract Act, 1872 is relevant to many agreements, but the document's subject may involve additional requirements. Stamp duty, registration, execution, attestation and regulatory questions depend on the instrument and circumstances. A document is not made suitable for every transaction by changing the parties' names in a template. The intended legal effect and the steps needed to use it should be considered together.",
    stages: [
      {
        title: "Prepare the background",
        description:
          "Describe the purpose, parties, intended outcome and agreed commercial points. Identify previous documents, unresolved instructions and any deadline for signing or sending the document.",
      },
      {
        title: "Develop and review the draft",
        description:
          "Where drafting is agreed, consider the structure, obligations and documents that form part of the arrangement. Record questions for instructions and distinguish proposed wording from points requiring negotiation.",
      },
      {
        title: "Confirm the final version and execution scope",
        description:
          "Review the agreed changes and attachments before finalisation. Clarify whether signing support, stamping, registration, delivery or later negotiations are included in the engagement.",
      },
    ],
    faqs: [
      {
        question: "Can an internet template be used without a review?",
        answer:
          "A template may omit issues specific to the arrangement or include terms that do not match the parties' instructions. A useful review starts with the actual transaction and the intended legal effect.",
      },
      {
        question:
          "Does preparing a draft include registration and stamp-related work?",
        answer:
          "Not automatically. The engagement should state whether these questions and any related steps are included. Their relevance depends on the document, its intended use and the applicable requirements.",
      },
      {
        question: "What makes a drafting consultation more useful?",
        answer:
          "Bring the full background, correct party details, agreed terms and the latest complete draft. Identify what is settled, what is negotiable and the date by which a response or final document is needed.",
      },
    ],
    sources: [
      contractSource,
      {
        title: "Registration Act, 1908 — India Code",
        url: act("68fce2b6-753d-4b78-8552-27a40a4336fe"),
      },
    ],
  },
  "negotiable-instruments-act": {
    overview:
      "Cheque dishonour enquiries require more than a copy of a returned cheque. The underlying transaction, the amount said to be payable, the bank's return information and the history of notices and payments all need attention. The enquiry may come from the recipient of an instrument or from someone who has received a demand or court papers. A review should identify that position and the relevant dates before a response or proceeding is discussed.",
    matters: [
      {
        title: "Dishonoured cheques and the underlying transaction",
        description:
          "The cheque should be considered with the agreement, invoice, loan or other transaction to which it relates. Prepare a clear calculation of the amount claimed and identify repayments, adjustments or disputes about the underlying obligation.",
      },
      {
        title: "Demand notices and responses",
        description:
          "The complete notice, its delivery records and the bank return information are important. Whether preparing a proposed notice or considering a response, the review needs the date sequence and the facts relied upon by each side.",
      },
      {
        title: "Existing complaints and other instruments",
        description:
          "A pending complaint requires the case papers, court orders and hearing details. Enquiries about promissory notes or bills of exchange should identify the instrument, parties, terms and relevant payment or endorsement history.",
      },
    ],
    documents: [
      "The cheque or other instrument and the bank return memo",
      "Agreement, invoice, loan records or other transaction documents",
      "Bank statements and details of payments or adjustments",
      "Demand notice, delivery records and any reply",
      "Complaint papers, court orders and relevant date information",
    ],
    framework:
      "The Negotiable Instruments Act, 1881 addresses promissory notes, bills of exchange and cheques. Cheque dishonour provisions, including Section 138, involve specific conditions and date-sensitive procedural questions. A returned cheque does not, by itself, establish every requirement for a particular proceeding. The underlying liability, instrument, notices and the current procedural position need to be considered together.",
    stages: [
      {
        title: "Build the transaction and date history",
        description:
          "Organise the instrument, bank return information, agreement and payment record. Record when notices were sent or received and whether a complaint or hearing already exists.",
      },
      {
        title: "Review the proposed notice, response or proceeding",
        description:
          "Identify the party's position, the amount in question and any disputed facts. Discuss the relevant requirements and the proposed legal work before a document is issued or a step is taken.",
      },
      {
        title: "Prepare for the agreed next stage",
        description:
          "Where assistance is agreed, assemble the notice or case response and supporting record. Keep later payments, communications and court directions together for any subsequent review.",
      },
    ],
    faqs: [
      {
        question: "Does every returned cheque lead to the same case?",
        answer:
          "No. The instrument, underlying transaction, reason and date history must be reviewed. The available legal route depends on the requirements applicable to the actual facts and documents.",
      },
      {
        question: "What if I have received a demand notice?",
        answer:
          "Keep the complete notice and the material showing when it was received. Gather the cheque-related and transaction records and contact the firm promptly so that the response and relevant dates can be considered.",
      },
      {
        question: "Should I mention part-payments or a disputed amount?",
        answer:
          "Yes. Payments, adjustments and correspondence about the amount are important parts of the account. A review should be based on the complete transaction history rather than the cheque alone.",
      },
    ],
    sources: [
      {
        title: "Negotiable Instruments Act, 1881 — India Code",
        url: act("82bf1927-5e52-4aab-a876-50552c5952cd"),
      },
    ],
  },
};
