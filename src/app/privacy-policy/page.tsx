import type { Metadata } from "next";
import { firm } from "@/lib/content";
import { PageHero, PolicyArticle } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
export const metadata: Metadata = pageMetadata({
  path: "/privacy-policy",
  title: "Privacy Policy",
  description:
    "Draft privacy information for the Remedium Law Firm website, subject to review before publication.",
});
export default function Privacy() {
  return (
    <>
      <PageHero
        eyebrow="PRIVACY POLICY"
        title="Your information deserves care."
        description="Draft privacy information. This page must be reviewed and completed before the website is published."
        imageSrc="/images/confidential-documents.png"
      />
      <PolicyArticle>
        <div className="notice">
          <strong>Draft for review · Not an approved policy</strong>
          <p>
            The firm must verify its data handling practices, hosting
            arrangements and applicable obligations before approving this
            policy.
          </p>
        </div>
        <h2>About this website</h2>
        <p>
          This website introduces Remedium Law Firm and includes an appointment
          request form. It has no user account system or configured analytics
          integration. Telephone and external map links are also provided.
        </p>
        <h2>Technical information</h2>
        <p>
          The hosting provider may process technical information such as IP
          addresses and request logs when serving the website. The provider,
          purposes, retention periods and any related service arrangements must
          be confirmed before publication.
        </p>
        <h2>Information shared with the firm</h2>
        <p>
          The appointment form prepares a WhatsApp message containing your name,
          mobile number, preferred date and time, and any brief enquiry you
          choose to include. Submitting opens WhatsApp; you must send the
          message there to share your request with the firm. The form does not
          store your details on this website or submit them to a website server.
        </p>
        <p>
          If you call the firm or share information through a separately agreed
          channel, ask how that information will be handled. Please do not send
          sensitive information before confirming the appropriate process.
        </p>
        <h2>External services</h2>
        <p>
          WhatsApp appointment requests and Google Maps links open external
          services, which handle information under their own terms and privacy
          practices. No interactive third-party map is embedded in this website.
        </p>
        <h2>Cookies and local storage</h2>
        <p>
          The application uses browser session storage to remember whether the
          entry disclaimer was accepted or declined in the current tab. This
          choice is stored locally and is not sent to the firm. It is normally
          removed when the tab session ends. If browser storage is unavailable,
          the choice is kept only in memory until the page reloads. No tracking
          cookies or configured analytics are used by the application. The final
          deployed environment and any future integrations must be reviewed
          before publication.
        </p>
        <h2>Questions and requests</h2>
        <p>
          For privacy-related enquiries, please contact the firm at{" "}
          <a href={firm.telephone}>{firm.phone}</a>. A verified privacy contact,
          request procedure, retention information and policy effective date
          must be supplied before publication.
        </p>
      </PolicyArticle>
    </>
  );
}
