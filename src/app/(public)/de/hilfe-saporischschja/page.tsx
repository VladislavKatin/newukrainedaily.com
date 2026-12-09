import { HelpHubView } from "@/components/help-zaporizhzhia";
import { buildHelpHubMetadata } from "@/lib/help-metadata";
import { helpDe } from "@/lib/help-zaporizhzhia-de";

export const metadata = buildHelpHubMetadata(helpDe);

export default function HilfeSaporischschjaPage() {
  return <HelpHubView copy={helpDe} />;
}
