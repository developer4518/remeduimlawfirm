// Practice areas confirmed by the firm in the project brief and subsequent updates.
// Introductions and discussion topics remain editable for editorial review.
// Topics describe the subject area; they do not claim separately verified specialisms.
type PracticeArea = {
  slug: string;
  title: string;
  icon: string;
  description: string;
  introduction: string;
  topics: string[];
  preparation: string;
  review: string;
  related: string[];
  reference?: { title: string; url: string };
};

export const services: PracticeArea[] = [
  {
    slug: "civil-litigation",
    title: "Civil Litigation",
    icon: "scale",
    description:
      "A considered approach to civil disputes, the relevant records and the available way forward.",
    introduction:
      "Civil litigation concerns disputes about civil rights and obligations. Remedium Law Firm provides assistance in this practice area, beginning with a review of the circumstances and the questions that need to be addressed. The appropriate approach depends on the documents, parties and nature of the dispute.",
    topics: [
      "Civil rights and obligations",
      "Agreements and correspondence relevant to a dispute",
      "Documents and questions concerning civil proceedings",
    ],
    preparation:
      "Prepare a factual timeline and gather any agreements, correspondence, notices or court papers relating to the dispute.",
    review:
      "An initial discussion considers the nature of the disagreement, the records available and any existing proceedings or dates that require attention.",
    related: [
      "arbitration-dispute-resolution",
      "property-real-estate",
      "legal-drafting",
    ],
  },
  {
    slug: "criminal-law",
    title: "Criminal Law",
    icon: "shield",
    description:
      "Attention to the facts, individual rights and procedural questions in criminal law matters.",
    introduction:
      "Criminal law matters require careful consideration of the allegations, relevant records and stage of the proceedings. Remedium Law Firm provides assistance in criminal law. A discussion of the particular facts helps define the scope of any proposed engagement without anticipating an outcome.",
    topics: [
      "The circumstances of a criminal law enquiry",
      "Notices, complaints and available case records",
      "Questions about the stage of a matter and possible next steps",
    ],
    preparation:
      "Keep any notices, complaints or court documents together, and note any dates already communicated to you.",
    review:
      "The discussion begins with the available facts and the current stage of the matter. The firm can explain what further information is needed to consider the enquiry.",
    related: ["cyber-law", "legal-drafting", "civil-litigation"],
  },
  {
    slug: "family-matrimonial",
    title: "Family & Matrimonial Law",
    icon: "heart",
    description:
      "A sensitive, measured approach to family relationships and matrimonial concerns.",
    introduction:
      "Family and matrimonial matters involve personal circumstances that deserve care and discretion. Remedium Law Firm provides assistance in this area. An initial conversation allows the circumstances, concerns and relevant records to be understood before a course of action is discussed.",
    topics: [
      "Family and matrimonial concerns",
      "Existing arrangements and relevant documents",
      "Questions about communication and possible resolution",
    ],
    preparation:
      "Prepare a short timeline, note your immediate concerns and identify any existing agreements, notices or proceedings.",
    review:
      "The firm considers the circumstances and priorities you describe. Any discussion of options is specific to those facts and the scope of the proposed engagement.",
    related: [
      "wills-succession",
      "arbitration-dispute-resolution",
      "legal-drafting",
    ],
  },
  {
    slug: "property-real-estate",
    title: "Property & Real Estate Law",
    icon: "landmark",
    description:
      "Clarity on property records, real estate arrangements and property-related legal questions.",
    introduction:
      "Property and real estate matters often turn on the wording and history of the relevant documents. Remedium Law Firm provides assistance with legal enquiries in this practice area. Reviewing the available records and understanding the purpose of the enquiry are important starting points.",
    topics: [
      "Property records and ownership-related questions",
      "Real estate agreements and correspondence",
      "Property-related disagreements",
    ],
    preparation:
      "Organise the property records you hold and note which are originals, copies or missing. Keep related correspondence and notices together.",
    review:
      "The firm considers the documents and the nature of the property enquiry. An initial discussion does not itself establish title or replace a matter-specific review.",
    related: ["civil-litigation", "wills-succession", "legal-drafting"],
  },
  {
    slug: "corporate-commercial",
    title: "Corporate & Commercial Law",
    icon: "building",
    description:
      "Thoughtful consideration of business relationships, commercial documents and corporate matters.",
    introduction:
      "Corporate and commercial law concerns the legal arrangements through which businesses operate and work with others. Remedium Law Firm provides assistance in this area. Understanding the business context and the intended transaction helps frame a useful review of the legal questions involved.",
    topics: [
      "Business relationships and commercial arrangements",
      "Corporate and contractual documents",
      "Questions arising from business transactions",
    ],
    preparation:
      "Gather the relevant business documents, draft agreements and correspondence. Describe the transaction or relationship and what you want to clarify.",
    review:
      "The discussion focuses on the proposed arrangement, the documents available and the issues requiring closer consideration before a scope is agreed.",
    related: [
      "employment-labour",
      "intellectual-property",
      "arbitration-dispute-resolution",
    ],
  },
  {
    slug: "consumer-law",
    title: "Consumer Law",
    icon: "scale",
    description:
      "Understanding concerns involving goods, services and consumer disputes.",
    introduction:
      "Consumer law enquiries may arise from concerns about goods or services and the records of the transaction. Remedium Law Firm provides assistance in this practice area. A clear account of the concern and the steps already taken supports an informed initial discussion.",
    topics: [
      "Goods and service-related concerns",
      "Transaction records and correspondence",
      "Questions about a consumer dispute",
    ],
    preparation:
      "Keep invoices, receipts, relevant terms and communications together. Record what happened and any response you have already received.",
    review:
      "The firm reviews the nature of the concern and the available supporting material before discussing the appropriate next steps for the enquiry.",
    related: ["civil-litigation", "cyber-law", "legal-drafting"],
  },
  {
    slug: "employment-labour",
    title: "Employment & Labour Law",
    icon: "briefcase",
    description:
      "A clear perspective on workplace relationships, employment documents and related disputes.",
    introduction:
      "Employment and labour matters involve the relationship between work arrangements, documents and the circumstances of a workplace concern. Remedium Law Firm provides assistance in this area. The relevant facts and records guide any discussion of the issues involved.",
    topics: [
      "Employment relationships and workplace concerns",
      "Employment agreements and workplace records",
      "Questions arising from an employment dispute",
    ],
    preparation:
      "Collect relevant agreements, workplace correspondence and records. Note the sequence of events and any dates mentioned in notices or communications.",
    review:
      "The firm considers the work arrangement, the documents available and the nature of the concern before discussing a proposed scope of assistance.",
    related: [
      "corporate-commercial",
      "arbitration-dispute-resolution",
      "legal-drafting",
    ],
  },
  {
    slug: "intellectual-property",
    title: "Intellectual Property Law",
    icon: "bulb",
    description:
      "A considered approach to legal questions surrounding brands, ideas and creative work.",
    introduction:
      "Intellectual property law concerns legal questions associated with brands, creative work and other intellectual assets. Remedium Law Firm provides assistance in this practice area. The nature of the material, available records and purpose of the enquiry help identify what needs to be reviewed.",
    topics: [
      "Brands and creative material",
      "Records relating to use, creation or ownership",
      "Intellectual property agreements and related questions",
    ],
    preparation:
      "Identify the material involved and gather relevant creation records, agreements, correspondence or registration documents you already hold.",
    review:
      "The discussion considers the material and the rights-related questions you want to understand. Any particular filing or dispute work should be included expressly in the agreed scope.",
    related: ["corporate-commercial", "cyber-law", "legal-drafting"],
  },
  {
    slug: "arbitration-dispute-resolution",
    title: "Arbitration & Dispute Resolution",
    icon: "handshake",
    description:
      "Exploring structured ways to address disagreements and consider resolution options.",
    introduction:
      "Dispute resolution involves considering how a disagreement may be addressed in its particular context. Remedium Law Firm provides assistance with arbitration and dispute resolution. Relevant agreements, communications and the stage of the disagreement inform the initial discussion.",
    topics: [
      "The background and current stage of a disagreement",
      "Relevant agreements and dispute-related correspondence",
      "Questions about possible resolution routes",
    ],
    preparation:
      "Organise the agreement connected to the dispute, correspondence between the parties and any notices or procedural communications.",
    review:
      "The firm considers the relevant contractual context and the issues in dispute. The suitability of any resolution route depends on the circumstances and applicable requirements.",
    related: ["civil-litigation", "corporate-commercial", "legal-drafting"],
  },
  {
    slug: "cyber-law",
    title: "Cyber Law",
    icon: "shield",
    description:
      "Careful attention to legal concerns arising from online activity and digital interactions.",
    introduction:
      "Cyber law enquiries concern legal issues connected with digital activity, electronic records and online interactions. Remedium Law Firm provides assistance in this area. Understanding the incident and the records available is a useful starting point for a discussion of the matter.",
    topics: [
      "Online interactions and digital incidents",
      "Electronic communications and available records",
      "Digital agreements and related legal questions",
    ],
    preparation:
      "Keep the electronic records already available to you and note the relevant dates, platforms and communications. Confirm a suitable channel before sharing sensitive material.",
    review:
      "The firm considers the account of the incident and the supporting information, then discusses what further review may be needed for the particular enquiry.",
    related: ["criminal-law", "consumer-law", "intellectual-property"],
  },
  {
    slug: "wills-succession",
    title: "Wills & Succession",
    icon: "landmark",
    description:
      "Thoughtful consideration of personal intentions, inheritance and succession-related questions.",
    introduction:
      "Wills and succession matters call for a careful understanding of personal circumstances and relevant records. Remedium Law Firm provides assistance in this practice area. A focused discussion can help identify the documentation and questions that require attention.",
    topics: [
      "Personal intentions and will-related questions",
      "Existing testamentary and estate records",
      "Inheritance and succession-related enquiries",
    ],
    preparation:
      "List the questions you want to discuss and identify any existing wills, relevant property records or other documents you already hold.",
    review:
      "The firm considers the circumstances and the purpose of the enquiry. Any documentation or further work is discussed in the context of the particular matter.",
    related: ["family-matrimonial", "property-real-estate", "legal-drafting"],
  },
  {
    slug: "legal-drafting",
    title: "Legal Drafting & Documentation",
    icon: "file",
    description:
      "Clear, purpose-led documents that reflect the facts and requirements of the matter.",
    introduction:
      "Legal drafting and documentation involve translating the purpose and circumstances of a matter into considered written terms. Remedium Law Firm provides assistance in this area. Clear instructions, relevant background and a review of any existing drafts support a useful starting point.",
    topics: [
      "The purpose and intended use of a legal document",
      "Agreements, notices and related documentation",
      "Existing drafts and instructions for review",
    ],
    preparation:
      "Describe the purpose of the document, the parties involved and the points to be addressed. Gather any existing drafts and relevant supporting records.",
    review:
      "The firm reviews the instructions and context before agreeing the document scope. Drafts and revisions are considered against that agreed purpose.",
    related: [
      "corporate-commercial",
      "property-real-estate",
      "civil-litigation",
    ],
  },
  {
    slug: "negotiable-instruments-act",
    title: "Negotiable Instruments Act",
    icon: "file",
    description:
      "Assistance with cheque dishonour and disputes involving negotiable instruments.",
    introduction:
      "The Negotiable Instruments Act, 1881 concerns cheques, promissory notes and bills of exchange. Remedium Law Firm provides assistance with enquiries in this practice area, including cheque dishonour matters. An initial discussion considers the transaction, the available records and the current stage of the matter.",
    topics: [
      "Cheque dishonour and payment-related disputes",
      "Promissory notes, bills of exchange and supporting records",
      "Notices, correspondence and existing court documents",
    ],
    preparation:
      "Keep the cheque or instrument, bank return memo, transaction records, correspondence and any notices or court papers together. Prepare a timeline of the relevant events.",
    review:
      "The firm considers the records, the circumstances of the transaction and any existing proceedings before discussing the proposed scope and next steps.",
    related: ["civil-litigation", "corporate-commercial", "legal-drafting"],
    reference: {
      title: "Negotiable instruments — reference reading (PDF)",
      url: "https://cdnbbsr.s3waas.gov.in/s3ec05740a02d0786a4239a62076f650cd/uploads/2023/11/2023111188.pdf",
    },
  },
];
