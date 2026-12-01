import { notFound } from "next/navigation";
import { TUTORIAL_LIST } from "@/data/tutorials";
import { TutorialDetailView } from "@/components/TutorialDetailView";

export function generateStaticParams() {
  return TUTORIAL_LIST.map((t) => ({ slug: t.slug }));
}

export default async function TutorialDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tut = TUTORIAL_LIST.find((t) => t.slug === slug);

  if (!tut) {
    notFound();
  }

  return <TutorialDetailView tut={tut} />;
}
