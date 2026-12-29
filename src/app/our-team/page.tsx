import type { Metadata } from "next";
import { PageHero, ContactBand } from "@/components/ui";
import { TeamSection } from "@/components/editorial-sections";
export const metadata: Metadata = {
  title: "Our Legal Team",
  description:
    "Our advocate profile section is awaiting verified information from Remedium Law Firm.",
};
export default function Team() {
  return (
    <>
      <PageHero
        eyebrow="OUR LEGAL TEAM"
        title="The people behind the perspective."
        description="Professional profiles, presented with the care and accuracy they deserve."
        variant={4}
      />
      <TeamSection full />
      <ContactBand />
    </>
  );
}
