import { createFileRoute } from "@tanstack/react-router";
import { Welcome } from "@/components/portfolio/welcome";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sam Wilson — AI & ML Developer Workspace" },
      {
        name: "description",
        content:
          "Explore Sam Wilson’s interactive developer portfolio: AI, computer vision, full-stack projects and real-world software.",
      },
      { property: "og:title", content: "Sam Wilson — AI & ML Developer Workspace" },
      {
        property: "og:description",
        content:
          "A developer workspace for intelligent systems, thoughtful software and open-source projects.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Welcome,
});
