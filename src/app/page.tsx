import { LandingExperience } from "@/components/landing-experience";

const iosUrl = process.env.NEXT_PUBLIC_ARKONE_IOS_URL || "#access";
const androidUrl = process.env.NEXT_PUBLIC_ARKONE_ANDROID_URL || "#access";
const webUrl = process.env.NEXT_PUBLIC_ARKONE_WEB_URL || "#access";

export default function HomePage() {
  return <LandingExperience androidUrl={androidUrl} iosUrl={iosUrl} webUrl={webUrl} />;
}
