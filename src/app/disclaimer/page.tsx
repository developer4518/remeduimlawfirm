import type { Metadata } from "next";
import { PageHero, PolicyArticle } from "@/components/ui";
import { services } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
export const metadata: Metadata = pageMetadata({
  path: "/disclaimer",
  title: "Disclaimer",
  description:
    "Important information about the general informational purpose and draft status of the Remedium Law Firm website.",
});
export default function Disclaimer() {
  return (
    <>
      <PageHero
        eyebrow="DISCLAIMER"
        title="Information with the right context."
        description="Please read the following information when using this website."
        imageSrc="/images/legal-writing.png"
      />
      <PolicyArticle>
        <div className="notice">
          <strong>Professional review required before publication</strong>
          <p>
            The website and this draft disclaimer must be reviewed against
            applicable Indian professional rules and other relevant
            requirements. No claim of legal compliance is made.
          </p>
        </div>
        <h2>General information only</h2>
        <p>
          This website is intended to provide general information about Remedium
          Law Firm and introductory legal awareness. Its contents do not
          constitute legal advice, a legal opinion or a substitute for advice on
          a particular matter.
        </p>
        <h2>No professional relationship through browsing</h2>
        <p>
          Visiting this website, reading its contents or making an enquiry does
          not by itself establish an advocate–client relationship. Any
          engagement must be discussed and separately agreed with the firm.
        </p>
        <h2>Draft content and placeholders</h2>
        <p>
          The firm has confirmed the {services.length} listed practice areas.
          Detailed descriptions remain editable for review. Team names, roles
          and photographs have been supplied by the firm. Sample articles, firm
          descriptions and policy text require review and approval before
          publication.
        </p>
        <h2>No assurance of outcomes</h2>
        <p>
          Legal matters depend on their facts and circumstances. Nothing on this
          website promises or guarantees an outcome.
        </p>
        <h2>External links and updates</h2>
        <p>
          External links are provided for convenience. Information may be
          incomplete or become outdated. Please confirm relevant details
          directly with the firm and seek advice appropriate to your situation.
        </p>
      </PolicyArticle>
    </>
  );
}
