import { notFound } from "next/navigation";
import { CaseStudyPage } from "@/components/lusion/CaseStudyPage";
import { caseBySlug, caseStudies } from "@/data/caseStudies";

export function generateStaticParams() {
  return caseStudies.map((item) => ({ slug: item.slug }));
}

export default async function ProjectCaseRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!caseBySlug(slug)) notFound();
  return <CaseStudyPage slug={slug} />;
}
