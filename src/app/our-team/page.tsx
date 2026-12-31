import type { Metadata } from "next";
import { PageHero, ContactBand } from "@/components/ui";
import { TeamSection } from "@/components/editorial-sections";
import { pageMetadata } from "@/lib/seo";
export const metadata: Metadata = pageMetadata({
  path: "/our-team",
  title: "Our Legal Team in Delhi",
  description:
    "Meet Manoj Jain (Sagar), Samson Honey, Aman Kumar, Tiya Singh and Vivek Yadav at Remedium Law Firm, Delhi.",
  keywords: [
    "Manoj Jain Sagar",
    "Samson Honey advocate",
    "Aman Kumar advocate",
    "Tiya Singh advocate",
    "Vivek Yadav advocate",
  ],
});
export default function Team() {
  return (
    <>
      <PageHero
        eyebrow="OUR LEGAL TEAM"
        title="The people behind the perspective."
        description="Professional profiles, presented with the care and accuracy they deserve."
        imageSrc="/images/team-chambers.png"
      />
      <TeamSection full />
      <ContactBand />
    </>
  );
}
