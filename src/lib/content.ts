import { services } from "./practice-areas";

// Practice areas are confirmed by the firm; editorial copy remains editable.
// Do not add unverified advocate identities, credentials, outcomes, or claims.
export const firm = {
  name: "Remedium Law Firm",
  phone: "+91 87500 05591",
  telephone: "tel:+918750005591",
  whatsapp: "918750005591",
  email: "info@remediumlawfirm.in",
  address:
    "316 Basement, near DAV Public School, Gagan Vihar, Krishna Nagar, Delhi, 110051",
  maps: "https://maps.google.com/maps?ftid=0x45aa2b8bd58d041f:0x30b96bb9cd84137f",
  chamberAddress: "Chamber No. 708, Patiala House Courts, Delhi",
  chamberMaps:
    "https://maps.google.com/maps?q=Chamber+708+Patiala+House+Courts+Delhi",
};

export const advocates = [
  {
    name: "Manoj Jain (Sagar)",
    role: "Founder & Advocate",
    image: "/images/advocates/sagar-jain.png",
  },
  {
    name: "Samson Honey",
    role: "Senior Associate Advocate",
    image: "/images/advocates/samson-honey.png",
  },
  {
    name: "Aman Kumar",
    role: "Associate Advocate",
    image: "/images/advocates/aman-kumar.png",
  },
  {
    name: "Tiya Singh",
    role: "Associate Advocate",
    image: "/images/advocates/tiya-singh.png",
  },
  {
    name: "Vivek Yadav",
    role: "Associate Advocate",
    image: "/images/advocates/vivek-yadav.png",
  },
];
// Entry notice supplied by the user; retain for the firm’s publication review.
export const disclaimer = {
  title: "Disclaimer",
  paragraphs: [
    "The information on Remedium Law Firm’s website is for general informational purposes only and does not constitute legal advice or create an advocate–client relationship. Content may describe legal topics and services but should not be relied upon as a substitute for professional advice tailored to your situation.",
    "Accessing this website does not form an advocate–client relationship. Laws vary by jurisdiction and change frequently; we do not guarantee the accuracy or completeness of the information. Any reliance on the content is at your own risk. By using this site, you agree that Remedium Law Firm is not responsible for any loss or damage arising from your use of the site.",
  ],
};
export { services };
export const articles = [
  {
    slug: "preparing-for-your-first-legal-consultation",
    category: "LEGAL AWARENESS",
    title:
      "Your first legal consultation. A little preparation goes a long way.",
    excerpt:
      "A practical starting point for organising your documents and the questions you want to ask.",
    readTime: "3 min read",
    sections: [
      {
        title: "Start with a clear timeline",
        body: "Write a short account of what happened, in the order it happened. Include relevant dates, the people involved and any action already taken. A simple factual timeline can make an initial discussion more focused.",
      },
      {
        title: "Organise the records you already have",
        body: "Gather the agreements, correspondence, notices and other records relevant to your enquiry. Keep originals safe and make a separate set of copies for discussion. Ask the firm how documents should be shared before sending anything sensitive.",
      },
      {
        title: "Write down your questions",
        body: "Consider what you would like to understand: the possible next steps, what further information may be needed and how engagement terms will be agreed. Explain any dates or notices that may require prompt attention.",
      },
      {
        title: "Clarify the engagement",
        body: "An initial enquiry does not by itself establish an advocate–client relationship. Confirm the scope, fees and terms of any proposed engagement directly with the firm before proceeding.",
      },
    ],
  },
  {
    slug: "keeping-your-property-documents-organised",
    category: "PROPERTY & DOCUMENTATION",
    title: "Property documents: bringing clarity to your records.",
    excerpt:
      "Why an organised set of records is a useful first step when discussing a property matter.",
    readTime: "3 min read",
    sections: [
      {
        title: "Build a document inventory",
        body: "List the property-related records you hold, where the originals are stored and which documents you only have as copies. The documents relevant to a particular enquiry will depend on its facts.",
      },
      {
        title: "Keep correspondence together",
        body: "Store related letters, notices, receipts and communications alongside your records. Preserve the dates and context of each item rather than editing the original documents.",
      },
      {
        title: "Identify questions for review",
        body: "Make a note of missing records, unclear terms or conflicting information. An organised file supports a focused discussion; it does not establish title or replace a legal review of the matter.",
      },
    ],
  },
  {
    slug: "reading-an-agreement-with-care",
    category: "EVERYDAY LEGAL",
    title: "Before you sign: make space to understand the agreement.",
    excerpt:
      "A thoughtful approach to reading documents and identifying questions for professional review.",
    readTime: "2 min read",
    sections: [
      {
        title: "Read the complete document",
        body: "Allow time to read the agreement, schedules and any documents it refers to. Keep a copy of the version you are reviewing so that changes can be tracked.",
      },
      {
        title: "Note what needs explanation",
        body: "Write down any language you do not understand and any obligations, timelines or payment terms you want clarified. Avoid relying on assumptions about what a term may mean.",
      },
      {
        title: "Seek advice specific to the document",
        body: "The meaning and effect of an agreement depend on its wording and circumstances. General reading tips are no substitute for advice on the actual document and your situation.",
      },
    ],
  },
];
export const faqs = [
  [
    "How can I contact the firm?",
    "Call +91 87500 05591 to discuss your enquiry and ask about the next steps. You can also find the office address and Google Maps link on our Contact page.",
  ],
  [
    "What should I prepare for an initial discussion?",
    "A brief timeline, the key documents you already hold and a list of questions can help. Please confirm how to share documents before sending sensitive information.",
  ],
  [
    "Can I visit the office without an appointment?",
    "Please call the firm before visiting to confirm availability and arrange a suitable time. Office hours have not been published.",
  ],
  [
    "How are professional fees agreed?",
    "The initial consultation is free. Fees, the scope of any further legal work and engagement terms are discussed and agreed separately with the firm.",
  ],
  [
    "Does contacting the firm create an advocate–client relationship?",
    "An enquiry alone does not establish an advocate–client relationship. Any engagement must be separately discussed and agreed with the firm.",
  ],
  [
    "Is the information on this website legal advice?",
    "No. This website provides general information only. Advice depends on the facts and circumstances of a particular matter. Please seek advice appropriate to your situation.",
  ],
  [
    "Are all listed practice areas confirmed services?",
    `Yes. Remedium Law Firm has confirmed all ${services.length} practice areas listed on this website. The scope, availability and terms for a particular matter should be discussed directly with the firm.`,
  ],
];
export const nav = [
  { href: "/about", label: "About us" },
  { href: "/practice-areas", label: "Practice Areas" },
  { href: "/our-team", label: "Our Legal Team" },
  { href: "/insights", label: "Insights" },
  { href: "/faqs", label: "FAQs" },
];
export function siteUrl() {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.remediumlawfirm.in";
  try {
    const url = new URL(configured);
    if (
      ["remediumlawfirm.in", "www.remediumlawfirm.in"].includes(url.hostname)
    ) {
      return "https://www.remediumlawfirm.in";
    }
    return ["https:", "http:"].includes(url.protocol) ? url.origin : undefined;
  } catch {
    return undefined;
  }
}
