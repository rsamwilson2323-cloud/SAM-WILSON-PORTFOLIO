import { createFileRoute, notFound } from "@tanstack/react-router";
import projects from "@/data/projects.json";
import { ProjectWorkspace } from "@/components/portfolio/project-workspace";
export const Route = createFileRoute("/projects_/$slug")({
  validateSearch: (search: Record<string, unknown>): { tab?: "gallery" } =>
    search["tab"] === "gallery" ? { tab: "gallery" } : {},
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Project"} — Sam Wilson` },
      {
        name: "description",
        content: loaderData?.problem ?? "Explore a project in Sam Wilson’s developer portfolio.",
      },
      { property: "og:title", content: `${loaderData?.title ?? "Project"} — Sam Wilson` },
      {
        property: "og:description",
        content: loaderData?.problem ?? "Explore a project in Sam Wilson’s developer portfolio.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectRoute,
});
function ProjectRoute() {
  const { slug } = Route.useParams();
  const { tab } = Route.useSearch();
  return <ProjectWorkspace slug={slug} initialTab={tab} />;
}
