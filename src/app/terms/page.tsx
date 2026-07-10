import type { Metadata } from "next";

import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms of Use | FallbackGuide",
  description:
    "Terms of Use for the FallbackGuide website, covering access requests, informational content, acceptable use, and service disclaimers.",
};

const sections = [
  {
    title: "Agreement to these terms",
    body: [
      "By using the FallbackGuide website, you agree to these Terms of Use. If you do not agree, do not use the site.",
      "These terms apply to the public-facing website, access request flow, community directory pages, and related informational content published through fallbackguide.com.",
    ],
  },
  {
    title: "What the site is for",
    body: [
      "The site is a product, information, and launch-access website for FallbackGuide. It may describe capabilities, show product simulations, link to platform destinations, and collect requests for access or download links.",
      "The site and its content may change over time as the product evolves, launches on new platforms, or updates its infrastructure.",
    ],
  },
  {
    title: "No emergency or professional service relationship",
    body: [
      "FallbackGuide is presented as a preparedness and continuity guidance product, but the website itself is not an emergency response service, dispatch service, medical service, legal service, or official government alert system.",
      "Nothing on the site should be treated as a substitute for professional advice, urgent emergency assistance, or direct guidance from qualified medical, legal, or safety professionals where those are required.",
    ],
  },
  {
    title: "Access requests and submissions",
    body: [
      "If you submit an email address, social profile, or other launch-request information, you agree that the information you provide is yours to submit and is accurate to the best of your knowledge.",
      "You may not use the access flow to send unlawful, abusive, misleading, spam, or automated submissions, or to interfere with the operation of the site.",
    ],
  },
  {
    title: "Community directory and outbound links",
    body: [
      "The communities directory is provided as an informational starting point. It may link to outside platforms such as Reddit, Facebook, Meetup, forums, and other third-party destinations.",
      "FallbackGuide does not control those external communities and is not responsible for their content, moderation, availability, safety, or ongoing activity.",
    ],
  },
  {
    title: "Intellectual property",
    body: [
      "The FallbackGuide branding, site design, copy, and original website materials are protected by applicable intellectual property laws and may not be copied, republished, or used commercially without permission.",
      "You may use the website for normal personal or internal evaluation purposes, but not to scrape, mirror, clone, or exploit the site or its content in a way that harms the service or its operator.",
    ],
  },
  {
    title: "Acceptable use",
    body: [
      "You agree not to misuse the site, attempt unauthorized access, interfere with hosting or availability, reverse engineer private systems, or use bots or scripts to overload forms, pages, or infrastructure.",
      "We may limit, suspend, or block access if we believe site usage is abusive, unlawful, fraudulent, or harmful to the product, users, or hosting environment.",
    ],
  },
  {
    title: "No warranty",
    body: [
      "The website is provided on an as-is and as-available basis. We do not guarantee that the site will always be uninterrupted, error-free, secure, or complete, or that any launch timeline or platform path will be available on any particular date.",
      "Product descriptions, simulations, screenshots, and access pathways may be illustrative and may change before or after release.",
    ],
  },
  {
    title: "Limitation of liability",
    body: [
      "To the fullest extent permitted by applicable law, the FallbackGuide site operator is not liable for indirect, incidental, special, consequential, or exemplary damages arising out of or related to use of the website.",
      "Where liability cannot be excluded, it will be limited to the minimum amount permitted by applicable law.",
    ],
  },
  {
    title: "Updates to these terms",
    body: [
      "We may update these Terms of Use as the product and website evolve. Continued use of the site after updated terms are posted means you accept the revised terms.",
    ],
  },
] as const;

export default function TermsPage() {
  return (
    <LegalPage
      intro="These terms govern use of the FallbackGuide website, its product information, its access-request flow, and its linked community directory."
      sections={[...sections]}
      title="Terms of Use"
      updatedLabel="Effective date: July 7, 2026"
    />
  );
}
