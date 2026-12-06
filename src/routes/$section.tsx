import { createFileRoute, notFound } from "@tanstack/react-router";
import { sections } from "@/data/profile";
import { SectionPage } from "@/components/portfolio/section-page";
export const Route = createFileRoute("/$section")({
  loader: ({ params }) => {
    const section = sections.find((s) => s.id === params.section);
    if (!section && params.section !== "projects") throw notFound();
    return {
      title: section?.title ?? "Featured projects",
      description:
        section?.subtitle ??
        "Ten open-source projects by Sam Wilson across AI, full-stack development, computer vision and automation.",
    };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Workspace"} — Sam Wilson` },
      {
        name: "description",
        content: loaderData?.description ?? "Sam Wilson’s developer portfolio.",
      },
      { property: "og:title", content: `${loaderData?.title ?? "Workspace"} — Sam Wilson` },
      {
        property: "og:description",
        content: loaderData?.description ?? "Sam Wilson’s developer portfolio.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SectionRoute,
});
function SectionRoute() {
  const { section } = Route.useParams();
  return <SectionPage key={section} section={section} />;
}
