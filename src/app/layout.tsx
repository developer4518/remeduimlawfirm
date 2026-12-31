import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { DisclaimerGate } from "@/components/disclaimer-gate";
import { Footer } from "@/components/ui";
import { siteUrl } from "@/lib/content";
import { AppointmentProvider } from "@/components/appointment-dialog";
import { defaultDescription, isIndexingEnabled, siteKeywords } from "@/lib/seo";
import { FirmStructuredData } from "@/components/structured-data";
import "./globals.css";
import "./reference-theme.css";
export const metadata: Metadata = {
  metadataBase: siteUrl() ? new URL(siteUrl()!) : undefined,
  title: {
    default: "Law Firm in Delhi | Remedium Law Firm",
    template: "%s | Remedium Law Firm",
  },
  description: defaultDescription,
  keywords: siteKeywords,
  applicationName: "Remedium Law Firm",
  category: "Legal services",
  robots: {
    index: isIndexingEnabled(),
    follow: isIndexingEnabled(),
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
        <FirmStructuredData />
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
