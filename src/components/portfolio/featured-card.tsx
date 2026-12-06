import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Image } from "lucide-react";
import projects from "@/data/projects.json";
import { ProjectIcon } from "./project-icon";
export function FeaturedCard({ index }: { index: number }) {
  const project = projects[index];
  if (!project) return null;
  return (
    <div className="featured-card relative">
      <Link
        to="/projects/$slug"
        params={{ slug: project.slug }}
        aria-label={project.title}
        className="absolute inset-0 z-0 rounded-[inherit]"
      />
      <div className="card-head pointer-events-none flex items-center justify-between">
        <ProjectIcon index={index} />
        <span className="card-category">{project.category}</span>
      </div>
      <div className="card-content pointer-events-none">
        <h3>{project.title}</h3>
        <p>{project.tagline}</p>
      </div>
      <div className="card-bottom flex items-center justify-between">
        <span className="chip pointer-events-none">{project.stack[0]}</span>
        <span className="relative z-10 flex items-center gap-3">
          <Link
            to="/projects/$slug"
            params={{ slug: project.slug }}
            search={{ tab: "gallery" }}
            className="text-primary inline-flex items-center gap-1 text-[11px] hover:underline"
          >
            <Image size={12} /> Gallery
          </Link>
          <ArrowUpRight size={14} className="text-muted-foreground" />
        </span>
      </div>
    </div>
  );
}
