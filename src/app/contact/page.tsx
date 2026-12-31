import type { Metadata } from "next";
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { firm } from "@/lib/content";
import { PageHero, ButtonLink } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { pageMetadata } from "@/lib/seo";
export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact Us in Gagan Vihar, Delhi",
  description: `Contact Remedium Law Firm on ${firm.phone}. Find our Gagan Vihar office, directions and chamber at Patiala House Courts, Delhi.`,
  keywords: [
    "contact Remedium Law Firm",
    "advocate Gagan Vihar Delhi",
    "Patiala House Courts chamber",
  ],
});
export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="CONTACT US"
        title="Your next step starts with a conversation."
        description="For enquiries and to arrange a discussion, please contact the firm directly."
        imageSrc="/images/contact-desk.png"
        actionHref={firm.telephone}
        actionLabel="Call the firm"
      />
      <section className="section container contact-grid">
        <Reveal>
          <p className="eyebrow">LET’S CONNECT</p>
          <h2>
            We’re in Delhi.
            <br />
            <em>Let’s talk.</em>
          </h2>
          <a className="contact-phone" href={firm.telephone}>
            <Phone size={24} strokeWidth={1.3} />
            {firm.phone}
            <ArrowUpRight size={23} />
          </a>
          <a className="contact-email" href={`mailto:${firm.email}`}>
            <Mail size={20} />
            <span>{firm.email}</span>
          </a>
          <div className="address-block">
            <MapPin size={23} strokeWidth={1.3} />
            <div>
              <h3>Visit the office</h3>
              <address>
                <a href={firm.maps} target="_blank" rel="noopener noreferrer">
                  {firm.address}
                </a>
              </address>
              <a
                className="text-link"
                href={firm.maps}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get directions
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
          <div className="address-block">
            <MapPin size={23} strokeWidth={1.3} />
            <div>
              <h3>Chamber</h3>
              <address>
                <a
                  href={firm.chamberMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {firm.chamberAddress}
                </a>
              </address>
            </div>
          </div>
          <p className="editorial-note">
            Please call ahead to confirm availability before visiting.
          </p>
        </Reveal>
        <Reveal className="location-card">
          <div className="map-art" aria-hidden="true">
            <span className="map-road road-1" />
            <span className="map-road road-2" />
            <span className="map-road road-3" />
            <span className="map-road road-4" />
            <span className="map-pin">
              <MapPin size={30} />
            </span>
            <span className="map-place">GAGAN VIHAR</span>
            <span className="map-caption">
              Illustrative location artwork · Not a navigation map
            </span>
          </div>
          <div className="location-card-bottom">
            <div>
              <span className="eyebrow">FIND US</span>
              <h3>Gagan Vihar, Delhi</h3>
            </div>
            <a
              href={firm.maps}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open office location in Google Maps"
            >
              <ArrowUpRight size={24} />
            </a>
          </div>
        </Reveal>
      </section>
      <section className="section contact-note">
        <div className="container intro-grid">
          <div>
            <p className="eyebrow">BEFORE YOU CONTACT US</p>
            <h2>
              A thoughtful
              <br />
              <em>first enquiry.</em>
            </h2>
          </div>
          <div>
            <p className="lead">
              A brief description of your enquiry is a useful starting point.
            </p>
            <p>
              Please avoid sharing sensitive documents until the firm confirms
              an appropriate way to receive them. An enquiry does not by itself
              establish an advocate–client relationship.
            </p>
            <ButtonLink href="/faqs">Read our FAQs</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
