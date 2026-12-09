import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ProjectFlowClient } from "@/components/ProjectFlowClient";
import {
  getAllProjects,
  getNextProject,
  getProjectBySlug,
} from "@/lib/gallery";
import { CATEGORY_LABELS } from "@/types/gallery";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "作品不存在" };
  }

  return {
    title: project.title,
    description: `${project.title} — ${project.subtitle || CATEGORY_LABELS[project.category].zh}`,
    openGraph: {
      title: project.title,
      images: [
        {
          url: project.cover.src,
          width: project.cover.width,
          height: project.cover.height,
        },
      ],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(project.slug);
  const category = CATEGORY_LABELS[project.category];

  return (
    <article className="mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-20">
      <div className="mb-10 md:mb-14">
        <Link
          href="/works"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-ink-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span>Back to Works</span>
        </Link>
      </div>

      {/* Minimal Header: Title, Category & Year only — letting photographs speak alone */}
      <header className="mb-14 md:mb-20 border-b border-hairline pb-8 md:pb-10">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            {project.subtitle && (
              <p className="text-[11px] uppercase tracking-[0.24em] text-ink-muted mb-2">
                {project.subtitle}
              </p>
            )}
            <h1 className="font-serif text-3xl md:text-5xl font-normal tracking-[0.04em] text-ink">
              {project.title}
            </h1>
          </div>
          <p className="text-xs tracking-[0.14em] text-ink-muted">
            {category.en} · {category.zh} · {project.year}
          </p>
        </div>
      </header>

      <ProjectFlowClient
        projectTitle={project.title}
        images={project.images}
      />

      {/* Footer Navigation to Next Series & Inquiry */}
      <nav
        aria-label="系列延續導覽"
        className="mt-20 md:mt-28 flex flex-col gap-8 border-t border-hairline pt-10 md:flex-row md:items-center md:justify-between"
      >
        <Link
          href="/contact"
          className="text-xs tracking-[0.14em] text-ink-muted underline underline-offset-4 decoration-hairline hover:text-ink hover:decoration-ink transition-colors"
        >
          有類似拍攝或合作需求？前往聯繫頁面 →
        </Link>

        {nextProject && nextProject.slug !== project.slug && (
          <Link
            href={`/works/${nextProject.slug}`}
            className="group inline-flex items-center gap-3 self-start md:self-auto"
          >
            <div className="text-left md:text-right">
              <span className="block text-[10px] uppercase tracking-[0.22em] text-ink-muted">
                Next Series
              </span>
              <span className="font-serif text-xl md:text-2xl tracking-[0.04em] text-ink group-hover:text-accent transition-colors">
                {nextProject.title}
              </span>
            </div>
            <ArrowRight
              className="h-4 w-4 text-ink-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ink"
              strokeWidth={1.5}
            />
          </Link>
        )}
      </nav>
    </article>
  );
}
