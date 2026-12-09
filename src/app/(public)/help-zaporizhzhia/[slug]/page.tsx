import { HelpGuideView } from "@/components/help-zaporizhzhia";
import { buildHelpGuideMetadata } from "@/lib/help-metadata";
import { helpEn } from "@/lib/help-zaporizhzhia";

export const dynamicParams = false;

export function generateStaticParams() {
  return helpEn.guides.map((guide) => ({ slug: guide.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return buildHelpGuideMetadata(helpEn, slug);
}

export default async function HelpGuidePage({ params }: Props) {
  const { slug } = await params;
  return <HelpGuideView copy={helpEn} slug={slug} />;
}
