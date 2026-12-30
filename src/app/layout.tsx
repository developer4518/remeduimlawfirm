import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { DisclaimerGate } from "@/components/disclaimer-gate";
import { Footer } from "@/components/ui";
import { siteUrl } from "@/lib/content";
import { AppointmentProvider } from "@/components/appointment-dialog";
import "./globals.css";
import "./reference-theme.css";
export const metadata: Metadata = {
  metadataBase: siteUrl() ? new URL(siteUrl()!) : undefined,
  title: {
    default: "Remedium Law Firm | Thoughtful Counsel, Delhi",
    template: "%s | Remedium Law Firm",
  },
  description:
    "Learn about Remedium Law Firm in Delhi. Explore the firm’s practice areas and legal awareness resources, or contact the office directly.",
  robots: {
    index: process.env.SITE_LAUNCH_APPROVED === "true",
    follow: process.env.SITE_LAUNCH_APPROVED === "true",
  },
  icons: {
    icon: "/brand/remedium-emblem.png",
    apple: "/brand/remedium-emblem.png",
  },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <DisclaimerGate>
          <AppointmentProvider>
            <a className="skip-link" href="#main">
              Skip to content
            </a>
            <Navigation />
            <main id="main" tabIndex={-1}>
              {children}
            </main>
            <Footer />
          </AppointmentProvider>
        </DisclaimerGate>
      </body>
    </html>
  );
}
