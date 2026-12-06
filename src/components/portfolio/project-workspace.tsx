import { useState } from "react";
import { Link } from "@tanstack/react-router";
import ReactMarkdown from "react-markdown";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Image,
  GitBranch,
  Code2,
  BookOpen,
  Layers3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import projects from "@/data/projects.json";
import nova from "@/assets/nova-workflow.png";
import formforge from "@/assets/formforge-workflow.png";
import { useRepository, useRepoStats } from "@/services/github";
import { ProjectIcon } from "./project-icon";
import { ProjectGallery } from "./project-gallery";
const tabs = [
  { id: "overview", label: "Overview", Icon: BookOpen },
  { id: "features", label: "Features", Icon: Layers3 },
  { id: "technology", label: "Technology", Icon: Code2 },
  { id: "architecture", label: "Architecture", Icon: GitBranch },
  { id: "gallery", label: "Gallery", Icon: Image },
  { id: "repository", label: "Repository", Icon: Github },
];
export function ProjectWorkspace({ slug, initialTab }: { slug: string; initialTab?: string | undefined }) {
  const project = projects.find((p) => p.slug === slug);
  if (!project)
    return (
      <div className="empty-state">
        <h1>Project not found</h1>
        <Button asChild variant="link">
          <Link to="/$section" params={{ section: "projects" }}>
            Back to projects
          </Link>
        </Button>
      </div>
    );
  return <ProjectContent key={`${slug}-${initialTab ?? ""}`} project={project} initialTab={initialTab} />;
}
function ProjectContent({
  project,
  initialTab,
}: {
  project: (typeof projects)[number];
  initialTab?: string | undefined;
}) {
  const [tab, setTab] = useState(initialTab ?? "overview");
  const { data: readme, isFetching, isError } = useRepository(project.repo, project.readme);
  const live = useRepoStats(project);
  const index = projects.indexOf(project);
  const previous = projects[(index + projects.length - 1) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return (
    <div className="content-page">
      <div className="flex justify-between items-center gap-3">
        <Button asChild variant="ghost" size="sm" className="text-muted-foreground px-0">
          <Link to="/$section" params={{ section: "projects" }}>
            <ArrowLeft size={13} /> All projects
          </Link>
        </Button>
        <span className="eyebrow">PROJECT {String(index + 1).padStart(2, "0")} / 10</span>
      </div>
      <div className="project-banner">
        <ProjectIcon index={index} />
        <div>
          <h1>{project.title}</h1>
          <p>{project.tagline}</p>
        </div>
      </div>
      <div className="project-tabs" role="tablist" aria-label="Project views">
        {tabs.map(({ id, label, Icon }) => (
          <Button
            role="tab"
            aria-selected={tab === id}
            key={id}
            variant="ghost"
            className={tab === id ? "active" : ""}
            onClick={() => setTab(id)}
          >
            <Icon size={13} />
            {label}
          </Button>
        ))}
      </div>
      <div role="tabpanel">
        {tab === "overview" && (
          <>
            <span className="eyebrow">{project.category.toUpperCase()}</span>
            <h2 className="overview-title">The idea behind {project.title}</h2>
            <p className="page-description">{project.description}</p>
            <h2 className="overview-title">The challenge & solution</h2>
            <p className="page-description">{project.problem}</p>
            <ul className="feature-list">
              {project.features.slice(0, 2).map((f) => (
                <li key={f}>
                  <CheckCircle2 size={17} />
                  {f}
                </li>
              ))}
            </ul>
            <div className="details-tags mt-6">
              {project.stack.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
            <Button asChild className="mt-7" size="sm">
              <a href={project.url} target="_blank" rel="noreferrer">
                <Github size={14} />
                Explore the source <ArrowUpRight size={13} />
              </a>
            </Button>
          </>
        )}
        {tab === "features" && (
          <>
            <h2 className="overview-title">What it does</h2>
            <ul className="feature-list">
              {project.features.map((f) => (
                <li key={f}>
                  <CheckCircle2 size={17} />
                  {f}
                </li>
              ))}
            </ul>
            <p className="page-description mt-5">
              Detailed implementation notes and usage are available in the Repository view.
            </p>
          </>
        )}
        {tab === "technology" && (
          <>
            <h2 className="overview-title">Built with</h2>
            <div className="skills-grid">
              {project.stack.map((s) => (
                <div className="skill-group" key={s}>
                  <Code2 size={19} className="text-cyan mb-4" />
                  <h3>{s}</h3>
                </div>
              ))}
            </div>
            <h2 className="overview-title">Repository languages</h2>
            <div className="details-tags">
              {(live?.languages ?? project.languages).map((s) => (
                <span className="chip" key={s}>
                  {s}
                </span>
              ))}
            </div>
          </>
        )}
        {tab === "architecture" && (
          <>
            <h2 className="overview-title">How the pieces connect</h2>
            <div className="workflow">
              {project.workflow.split(" → ").map((s, i) => (
                <div className="workflow-item" key={s}>
                  <small>0{i + 1}</small>
                  {s}
                </div>
              ))}
            </div>
            {project.slug === "nova-ai" && (
              <div className="project-gallery mt-7">
                <img
                  src={nova}
                  alt="NOVA AI architecture: React frontend, Node orchestrator, Gemini Live and Python desktop tools"
                />
              </div>
            )}
            {project.slug === "formforge-ai" && (
              <div className="project-gallery mt-7">
                <img
                  src={formforge}
                  alt="FormForge AI n8n workflow: chat trigger, AI agent, payload builder and Google Forms API"
                />
              </div>
            )}
            <p className="page-description mt-6">{project.problem}</p>
          </>
        )}
        {tab === "gallery" && <ProjectGallery project={project} />}
        {tab === "repository" && (
          <>
            <div className="flex justify-between items-center flex-wrap gap-3 mb-5">
              <span className="chip">
                {isFetching
                  ? "Refreshing README…"
                  : isError
                    ? "Saved README · GitHub unavailable"
                    : "README · GitHub"}
              </span>
              <Button asChild size="sm" variant="outline">
                <a href={project.url} target="_blank" rel="noreferrer">
                  <Github size={14} />
                  View on GitHub <ArrowUpRight size={12} />
                </a>
              </Button>
            </div>
            <div className="prose">
              <ReactMarkdown
                skipHtml
                components={{
                  img: () => null,
                  a: ({ href, children }) => {
                    const url = href?.startsWith("http")
                      ? href
                      : href?.startsWith("#")
                        ? `${project.url}#${href.slice(1)}`
                        : `${project.url}/blob/${project.branch}/${href ?? ""}`;
                    return (
                      <a href={url} target="_blank" rel="noreferrer">
                        {children}
                      </a>
                    );
                  },
                }}
              >
                {readme}
              </ReactMarkdown>
            </div>
          </>
        )}
      </div>
      <div className="project-bottom">
        {previous && (
          <Button asChild variant="ghost" size="sm">
            <Link to="/projects/$slug" params={{ slug: previous.slug }}>
              <ArrowLeft size={13} />
              Previous project
            </Link>
          </Button>
        )}
        {next && (
          <Button asChild variant="ghost" size="sm">
            <Link to="/projects/$slug" params={{ slug: next.slug }}>
              Next project
              <ArrowRight size={13} />
            </Link>
          </Button>
        )}
      </div>
    </div>
  );
}
