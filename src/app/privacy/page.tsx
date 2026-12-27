import type { Metadata } from "next";

import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy | FallbackGuide",
  description:
    "Privacy Policy for the FallbackGuide website, including access request handling, hosting, and external service disclosures.",
};

const sections = [
  {
    title: "Optional visit measurement",
    body: [
      "We keep a daily count of visible public pages viewed, without extra cookies. The counter stores only a total for each day and site. It does not save IP addresses, user identifiers, page paths or form details. Application and administration pages are excluded.",
      "For US visitors this count starts by default unless declined. Elsewhere we wait for permission. The counter respects Global Privacy Control and Do Not Track. Google Analytics cookies require your permission. Choose Decline in the banner or reopen Cookie preferences in the footer to opt out of both going forward.",
    ],
  },
  {
    title: "What this policy covers",
    body: [
      "This Privacy Policy explains how the FallbackGuide website handles information when you visit the site, request access, or use links to related platforms and services.",
      "The site is designed as a public product and access page for FallbackGuide. It is not a full user-account platform today, so the main information flow is limited to website usage data and access request submissions.",
    ],
  },
  {
    title: "Information we collect",
    body: [
      "If you apply for pilot access or ask for a download link, we may collect your name, email address, social profile link, platform choices, location, device details, written answers about your background or use case, review notes tied to the request, and the time the request was created or updated.",
      "Like most websites, the site and its hosting providers may also process standard technical data such as IP address, browser type, device information, request logs, and basic diagnostic or security records needed to serve the site.",
    ],
  },
  {
    title: "How we use information",
    body: [
      "We use submitted contact and application information to review pilot applicants, organize platform interest, decide who to invite, send TestFlight or other install links, respond when a release path opens, and operate or improve the FallbackGuide launch flow.",
      "Technical information is used to host, secure, monitor, troubleshoot, and improve the site, and to prevent abuse or misuse of the access request system.",
    ],
  },
  {
    title: "Where information is stored",
    body: [
      "Access requests may be stored through infrastructure used by the site operator, including website hosting and, when configured, database services used for production intake handling.",
      "At the time of this policy, the site may use Vercel for hosting and may use Supabase for production lead or request storage when enabled.",
    ],
  },
  {
    title: "Sharing and external services",
    body: [
      "We do not describe the site as selling personal information. Information may be disclosed to service providers that help host, secure, or operate the site, but only as needed for those services.",
      "The site also links to third-party destinations such as Reddit, Facebook, Meetup, app stores, and other external websites. Those services operate under their own terms and privacy practices, and FallbackGuide is not responsible for them.",
    ],
  },
  {
    title: "Retention",
    body: [
      "We keep access request information for as long as reasonably needed to operate the launch, follow up on requests, maintain records, or meet legitimate operational, security, or legal needs.",
      "We may delete, aggregate, or de-identify request information when it is no longer needed for those purposes.",
    ],
  },
  {
    title: "Your choices",
    body: [
      "You can choose not to submit your application details or platform interest information, but that means we may not be able to review you or send a release or download link later.",
      "If you want a submitted access request reviewed, corrected, or deleted, use the contact path made available through the FallbackGuide service or reply through the release communication channel you used with us.",
    ],
  },
  {
    title: "Security",
    body: [
      "We use reasonable administrative and technical measures appropriate to a launch-stage website, but no online system can guarantee absolute security.",
      "You should avoid sending sensitive personal information through the access request form, because the site is intended for launch qualification and platform access requests, not for confidential communications.",
    ],
  },
  {
    title: "Children",
    body: [
      "The website is not intended for children under 13, and we do not intentionally collect personal information from children through the access request flow.",
    ],
  },
  {
    title: "Updates to this policy",
    body: [
      "We may revise this Privacy Policy as the product, infrastructure, or legal posture changes. Updated versions will be posted on this page with a refreshed effective date.",
    ],
  },
] as const;

export default function PrivacyPage() {
  return (
    <LegalPage
      intro="This page explains what information the FallbackGuide website collects, how it is used, and what happens when you submit an access request."
      sections={[...sections]}
      title="Privacy Policy"
      updatedLabel="Updated December 2026"
    />
  );
}
