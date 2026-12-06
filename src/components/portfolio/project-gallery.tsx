import { useState } from "react";
import { ArrowLeft, ArrowRight, GitBranch, Layers3, Sparkles, Star } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useRepoStats } from "@/services/github";
import projects from "@/data/projects.json";
import nova from "@/assets/nova-workflow.png";
import food from "@/assets/foodie-cover.jpg";
import formforge from "@/assets/formforge-workflow.png";

type Project = (typeof projects)[number];
type Item =
  | { kind: "image"; src: string; title: string; caption: string }
  | { kind: "workflow" | "features" | "stack" | "snapshot"; title: string; caption: string };

// Any screenshots dropped into src/assets/gallery/<project-slug>/ are picked up automatically.
const userImages = import.meta.glob("/src/assets/gallery/*/*.{png,jpg,jpeg,webp,gif,avif}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

function buildItems(project: Project): Item[] {
  const items: Item[] = [];
  for (const [path, src] of Object.entries(userImages).sort(([a], [b]) => a.localeCompare(b))) {
    if (path.split("/").at(-2) === project.slug)
      items.push({
        kind: "image",
        src,
        title: "Screenshot",
        caption: path.split("/").at(-1) ?? "Screenshot",
      });
  }
  if (project.slug === "nova-ai")
    items.push({
      kind: "image",
      src: nova,
      title: "Architecture diagram",
      caption: "Original repository asset",
    });
  if (project.slug === "formforge-ai")
    items.push({
      kind: "image",
      src: formforge,
      title: "n8n workflow",
      caption: "Original repository asset",
    });
  if (project.slug === "foodiehub")
    items.push({
      kind: "image",
      src: food,
      title: "Project cover",
      caption: "Original repository asset",
    });
  items.push(
    { kind: "workflow", title: "How it works", caption: "System flow" },
    { kind: "features", title: "Key features", caption: "What it does" },
    { kind: "stack", title: "Tech stack", caption: "Built with" },
    { kind: "snapshot", title: "Repository snapshot", caption: "GitHub" },
  );
  return items;
}

function Card({ item, project, large }: { item: Item; project: Project; large?: boolean }) {
  const live = useRepoStats(project);
  if (item.kind === "image")
    return <img className="gallery-img" src={item.src} alt={`${project.title}: ${item.title}`} />;
  return (
    <div className={`gallery-card ${large ? "large" : ""}`}>
      <small className="eyebrow">{project.title.toUpperCase()}</small>
      <h3>{item.title}</h3>
      {item.kind === "workflow" && (
        <ol className="gallery-flow">
          {project.workflow.split(" → ").map((s, i) => (
            <li key={s}>
              <span>{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
      )}
      {item.kind === "features" && (
        <ul className="gallery-list">
          {project.features.slice(0, large ? 8 : 3).map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      )}
      {item.kind === "stack" && (
        <div className="details-tags">
          {project.stack.map((s) => (
            <span className="chip" key={s}>
              {s}
            </span>
          ))}
        </div>
      )}
      {item.kind === "snapshot" && (
        <div className="stats-row">
          <div>
            <strong>{live?.stars ?? project.stars}</strong>
            <small>Stars</small>
          </div>
          <div>
            <strong>{live?.forks ?? project.forks}</strong>
            <small>Forks</small>
          </div>
          <div>
            <strong>{(live?.languages ?? project.languages).length}</strong>
            <small>Languages</small>
          </div>
        </div>
      )}
    </div>
  );
}

const icons = { image: Sparkles, workflow: GitBranch, features: Layers3, stack: Layers3, snapshot: Star };

export function ProjectGallery({ project }: { project: Project }) {
  const items = buildItems(project);
  const [open, setOpen] = useState<number | null>(null);
  const current = open === null ? null : items[open];
  const go = (d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length));
  return (
    <>
      <h2 className="overview-title">Gallery</h2>
      <p className="page-description">
        {items.length} items · click any tile to view it larger. Add your own screenshots to{" "}
        <code>src/assets/gallery/{project.slug}/</code>.
      </p>
      <div className="gallery-grid">
        {items.map((item, i) => {
          const Icon = icons[item.kind];
          return (
            <button
              type="button"
              key={`${item.kind}-${i}`}
              className="gallery-tile"
              onClick={() => setOpen(i)}
              aria-label={`Open ${item.title}`}
            >
              <Card item={item} project={project} />
              <span className="gallery-label">
                <Icon size={12} /> {item.title}
              </span>
            </button>
          );
        })}
      </div>
      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="gallery-dialog max-w-3xl">
          <DialogTitle>{current?.title}</DialogTitle>
          <DialogDescription>
            {project.title} · {current?.caption}
          </DialogDescription>
          {current && <Card item={current} project={project} large />}
          <div className="flex items-center justify-between">
            <Button variant="ghost" size="sm" onClick={() => go(-1)}>
              <ArrowLeft size={13} /> Previous
            </Button>
            <span className="text-muted-foreground text-xs">
              {(open ?? 0) + 1} / {items.length}
            </span>
            <Button variant="ghost" size="sm" onClick={() => go(1)}>
              Next <ArrowRight size={13} />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
