import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JobDetail } from "@/components/careers/job-detail";
import { jobs } from "@/content/jobs";

type JobPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return jobs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: JobPageProps): Promise<Metadata> {
  const { slug } = await params;
  const job = jobs.find((entry) => entry.slug === slug);
  if (!job) return { title: "Vacante no encontrada" };
  return { title: job.title, description: job.summary };
}

export default async function JobPage({ params }: JobPageProps) {
  const { slug } = await params;
  const job = jobs.find((entry) => entry.slug === slug);
  if (!job) notFound();
  return <main id="contenido"><JobDetail job={job} /></main>;
}