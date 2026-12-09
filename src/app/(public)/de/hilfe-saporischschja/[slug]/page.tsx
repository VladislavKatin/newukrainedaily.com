import { HelpGuideView } from "@/components/help-zaporizhzhia";
import { buildHelpGuideMetadata } from "@/lib/help-metadata";
import { helpDe } from "@/lib/help-zaporizhzhia-de";

export const dynamicParams = false;

export function generateStaticParams() {
  return helpDe.guides.map((guide) => ({ slug: guide.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return buildHelpGuideMetadata(helpDe, slug);
}

export default async function HilfeRatgeberPage({ params }: Props) {
  const { slug } = await params;
  return <HelpGuideView copy={helpDe} slug={slug} />;
}
