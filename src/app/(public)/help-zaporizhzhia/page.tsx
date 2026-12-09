import { HelpHubView } from "@/components/help-zaporizhzhia";
import { buildHelpHubMetadata } from "@/lib/help-metadata";
import { helpEn } from "@/lib/help-zaporizhzhia";

export const metadata = buildHelpHubMetadata(helpEn);

export default function HelpZaporizhzhiaPage() {
  return <HelpHubView copy={helpEn} />;
}
