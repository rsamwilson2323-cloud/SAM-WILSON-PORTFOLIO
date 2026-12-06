import { useState, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import {
  MessageSquare,
  FolderCode,
  UserRound,
  Layers3,
  BriefcaseBusiness,
  GraduationCap,
  Github,
  Linkedin,
  Mail,
  Search,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRight,
  X,
  Menu,
  ArrowUpRight,
  MapPin,
  Code2,
  Globe,
  Download,
  CheckCheck,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import portrait from "@/assets/portrait.png";
import resume from "@/assets/resume.pdf";
import projects from "@/data/projects.json";
import { profile, sections } from "@/data/profile";
import { hasCachedLive, isLiveQuery, useGithubProfile, useRepoStats } from "@/services/github";
import { ProjectIcon } from "./project-icon";
const sectionIcons = [
  UserRound,
  Layers3,
  BriefcaseBusiness,
  GraduationCap,
  Github,
  Linkedin,
  Mail,
];
const railItems = [
  { id: "home", title: "Welcome", Icon: MessageSquare },
  { id: "projects", title: "Projects", Icon: FolderCode },
  { id: "about", title: "About me", Icon: UserRound },
  { id: "skills", title: "Skills & technologies", Icon: Layers3 },
  { id: "experience", title: "Experience", Icon: BriefcaseBusiness },
  { id: "education", title: "Education", Icon: GraduationCap },
];
export function PortfolioShell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [sidebar, setSidebar] = useState(true);
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const [details, setDetails] = useState(true);
  const [mobileDetails, setMobileDetails] = useState(false);
  const currentProject = projects.find((p) => pathname === `/projects/${p.slug}`);
  const liveStats = useRepoStats(currentProject);
  const currentSection = sections.find((s) => pathname === `/${s.id}`);
  const githubQuery = useGithubProfile();
  const github = githubQuery.data;
  const term = query.toLowerCase().trim();
  const filteredProjects = projects.filter(
    (p) =>
      `${p.title} ${p.tagline} ${p.stack.join(" ")} ${p.category}`.toLowerCase().includes(term) &&
      (filter !== "ai" || /AI|Vision|Automation/.test(p.category)),
  );
  const filteredSections = sections.filter((s) =>
    `${s.title} ${s.subtitle}`.toLowerCase().includes(term),
  );
  const closeNavigation = () => setMobileSidebar(false);
  return (
    <div className={`app-shell ${!sidebar ? "no-sidebar" : ""} ${!details ? "no-details" : ""}`}>
      <aside className="rail" aria-label="Main navigation">
        <Link to="/" className="brand-mark" title="Sam Wilson home" onClick={closeNavigation}>
          sw<span className="sr-only">Sam Wilson</span>
        </Link>
        <nav className="rail-nav">
          {railItems.map(({ id, title, Icon }) => (
            <Button
              key={id}
              asChild
              variant="ghost"
              size="icon"
              className={`rail-button ${(id === "home" ? pathname === "/" : id === "projects" ? pathname.startsWith("/projects") : pathname === `/${id}`) ? "active" : ""}`}
              title={title}
            >
              {id === "home" ? (
                <Link to="/" aria-label={title} onClick={closeNavigation}>
                  <Icon strokeWidth={1.6} />
                </Link>
              ) : (
                <Link
                  to="/$section"
                  params={{ section: id }}
                  aria-label={title}
                  onClick={closeNavigation}
                >
                  <Icon strokeWidth={1.6} />
                </Link>
              )}
            </Button>
          ))}
        </nav>
        <div className="mt-auto flex flex-col items-center gap-3">
          <Button asChild variant="ghost" size="icon" className="rail-button" title="Contact Sam">
            <Link
              to="/$section"
              params={{ section: "contact" }}
              aria-label="Contact Sam"
              onClick={closeNavigation}
            >
              <Mail strokeWidth={1.6} />
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="rail-button hidden md:inline-flex"
            title={sidebar ? "Collapse sidebar" : "Expand sidebar"}
            aria-label={sidebar ? "Collapse sidebar" : "Expand sidebar"}
            onClick={() => setSidebar((v) => !v)}
          >
            {sidebar ? <PanelLeftClose strokeWidth={1.5} /> : <PanelLeftOpen strokeWidth={1.5} />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="rail-button md:hidden"
            title="Open navigation"
            aria-label="Open navigation"
            onClick={() => setMobileSidebar((v) => !v)}
          >
            <PanelLeftOpen />
          </Button>
          <Link to="/$section" params={{ section: "about" }} title="About Sam">
            <img className="avatar rail-avatar" src={portrait} alt="Sam Wilson profile" />
          </Link>
        </div>
      </aside>
      {(sidebar || mobileSidebar) && (
        <aside
          className={`sidebar ${mobileSidebar ? "mobile-open" : ""}`}
          aria-label="Portfolio explorer"
        >
          <div className="sidebar-top">
            <div className="sidebar-brand">
              <div>
                <h2>
                  Sam Wilson<span className="text-primary">.</span>
                </h2>
                <small>THE DEVELOPER WORKSPACE</small>
              </div>
              <Button
                variant="ghost"
                size="icon"
                title="Close explorer"
                aria-label="Close explorer"
                className="mobile-menu"
                onClick={() => setMobileSidebar(false)}
              >
                <X size={16} />
              </Button>
              <span className="status-dot hidden md:inline-block" />
            </div>
            <div className="search-box">
              <Search size={14} />
              <input
                aria-label="Search projects and navigation"
                placeholder="Search the workspace..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {query && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                  aria-label="Clear search"
                  onClick={() => setQuery("")}
                >
                  <X size={12} />
                </Button>
              )}
            </div>
            <div className="sidebar-tabs">
              {[
                ["all", "All"],
                ["projects", "Projects"],
                ["ai", "AI & ML"],
              ].map(([id, label]) => (
                <Button
                  key={id}
                  variant="ghost"
                  size="sm"
                  className={filter === id ? "active" : "text-muted-foreground"}
                  onClick={() => setFilter(id ?? "all")}
                >
                  {label}
                </Button>
              ))}
            </div>
          </div>
          <div className="sidebar-scroll">
            {filter === "all" && !term && (
              <Button
                asChild
                variant="ghost"
                className={`conversation ${pathname === "/" ? "active" : ""}`}
              >
                <Link to="/" onClick={closeNavigation}>
                  <span className="project-icon">
                    <MessageSquare strokeWidth={1.6} />
                  </span>
                  <span className="conversation-copy">
                    <strong>
                      Welcome to my world <span className="text-primary">✦</span>
                    </strong>
                    <p>A little about me. A lot of possibility.</p>
                    <small>Start here</small>
                  </span>
                  <CheckCheck size={14} className="text-primary" />
                </Link>
              </Button>
            )}
            <div className="list-label">
              <span>FEATURED PROJECTS</span>
              <span>{filteredProjects.length.toString().padStart(2, "0")}</span>
            </div>
            {filteredProjects.map((p) => (
              <Button
                key={p.slug}
                asChild
                variant="ghost"
                className={`conversation ${currentProject?.slug === p.slug ? "active" : ""}`}
              >
                <Link to="/projects/$slug" params={{ slug: p.slug }} onClick={closeNavigation}>
                  <ProjectIcon index={projects.indexOf(p)} />
                  <span className="conversation-copy">
                    <strong>{p.title}</strong>
                    <p>{p.tagline}</p>
                    <small>{p.stack.slice(0, 2).join(" · ")}</small>
                  </span>
                  <ChevronRight size={11} className="text-muted-foreground" />
                </Link>
              </Button>
            ))}
            {filter === "all" && filteredSections.length > 0 && (
              <>
                <div className="list-label">
                  <span>BEYOND THE CODE</span>
                </div>
                {filteredSections.map((s) => {
                  const Icon = sectionIcons[sections.indexOf(s)] ?? UserRound;
                  return (
                    <Button
                      asChild
                      key={s.id}
                      variant="ghost"
                      className={`conversation h-[62px] ${pathname === `/${s.id}` ? "active" : ""}`}
                    >
                      <Link to="/$section" params={{ section: s.id }} onClick={closeNavigation}>
                        <span className="project-icon h-8 w-8 bg-transparent text-muted-foreground">
                          <Icon size={18} strokeWidth={1.5} />
                        </span>
                        <span className="conversation-copy">
                          <strong>{s.title}</strong>
                          <p>{s.subtitle}</p>
                        </span>
                      </Link>
                    </Button>
                  );
                })}
              </>
            )}
            {filteredProjects.length === 0 &&
              (filter !== "all" || filteredSections.length === 0) && (
                <div className="empty-state text-xs">No matches for “{query}”.</div>
              )}
          </div>
          <div className="sidebar-bottom">
            <span className="status-dot" />
            <div>
              <span>Always learning. Always building.</span>
              <small>Coimbatore, India</small>
            </div>
          </div>
        </aside>
      )}
      <main className="workspace">
        <header className="workspace-header">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="mobile-menu text-muted-foreground"
              aria-label="Browse portfolio"
              title="Browse portfolio"
              onClick={() => setMobileSidebar((v) => !v)}
            >
              <Menu size={18} />
            </Button>
            {currentProject ? (
              <ProjectIcon index={projects.indexOf(currentProject)} />
            ) : (
              <img className="avatar h-9 w-9" src={portrait} alt="" />
            )}
            <div>
              <h3>
                {currentProject?.title ??
                  currentSection?.title ??
                  (pathname === "/projects" ? "All projects" : "Welcome to my workspace")}
              </h3>
              <p className="flex items-center gap-1.5">
                {pathname === "/" && <span className="status-dot" />}
                {currentProject?.category ??
                  currentSection?.subtitle ??
                  (pathname === "/projects"
                    ? "10 ideas, built into reality"
                    : "AI & ML Developer · Building with purpose")}
              </p>
            </div>
          </div>
          <div className="header-actions">
            <Button asChild variant="ghost" size="icon" title="GitHub profile">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="Visit GitHub">
                <Github size={17} />
              </a>
            </Button>
            <Button asChild variant="ghost" size="icon" title="LinkedIn profile">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="Visit LinkedIn"
              >
                <Linkedin size={17} />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              title="Toggle details"
              aria-label="Toggle details"
              onClick={() => {
                if (window.innerWidth <= 1180) setMobileDetails((v) => !v);
                else setDetails((v) => !v);
              }}
            >
              <PanelRight size={17} />
            </Button>
          </div>
        </header>
        <div className="workspace-body">{children}</div>
        <footer className="workspace-footer">
          <span className="flex items-center gap-1.5">
            <Code2 size={11} /> Crafted by Sam Wilson <span className="text-primary">·</span>{" "}
            Powered by curiosity
          </span>
          <span className="footer-right flex items-center gap-1.5">
            <span className="status-dot" /> Open to new possibilities
          </span>
        </footer>
      </main>
      {(details || mobileDetails) && (
        <aside
          className={`details-panel ${mobileDetails ? "mobile-open" : ""}`}
          aria-label="Workspace details"
        >
          <div className="details-header">
            <h3>{currentProject ? "Project details" : "Profile details"}</h3>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Close details"
              title="Close details"
              className="text-muted-foreground h-7 w-7"
              onClick={() => {
                setDetails(false);
                setMobileDetails(false);
              }}
            >
              <X size={14} />
            </Button>
          </div>
          <div className="details-profile">
            {currentProject ? (
              <div className="flex justify-center">
                <ProjectIcon index={projects.indexOf(currentProject)} />
              </div>
            ) : (
              <img className="avatar details-avatar" src={portrait} alt="Sam Wilson" />
            )}
            <h3>{currentProject?.title ?? profile.name}</h3>
            <p>{currentProject?.category ?? "AI & ML Developer · CSE Student"}</p>
            <span className="availability">
              <span className="status-dot" />
              {currentProject ? "Open source on GitHub" : "Open to opportunities"}
            </span>
          </div>
          <div className="details-section">
            <h4>{currentProject ? "REPOSITORY INFO" : "THE QUICK INTRO"}</h4>
            {currentProject ? (
              <>
                <InfoRow
                  Icon={Code2}
                  label="Primary language"
                  value={liveStats?.languages[0] ?? currentProject.languages[0] ?? "Not specified"}
                />
                <InfoRow
                  Icon={Globe}
                  label="Last repository update"
                  value={new Date(liveStats?.updated ?? currentProject.updated).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                    timeZone: "UTC",
                  })}
                />
                <InfoRow Icon={Github} label="Repository" value={currentProject.repo} />
              </>
            ) : (
              <>
                <InfoRow Icon={MapPin} label="Based in" value="Coimbatore, Tamil Nadu, India" />
                <InfoRow Icon={GraduationCap} label="Education" value="B.E. CSE (AI & ML)" />
              </>
            )}
          </div>
          <div className="details-section">
            <h4>{currentProject ? "TECHNOLOGY STACK" : "AREAS OF INTEREST"}</h4>
            <div className="details-tags">
              {(
                currentProject?.stack ?? [
                  "Artificial Intelligence",
                  "Machine Learning",
                  "Computer Vision",
                  "Full Stack",
                  "Generative AI",
                  "Robotics",
                  "IoT",
                ]
              ).map((t) => (
                <span className="chip" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="details-section">
            <h4 className="flex items-center justify-between">
              {currentProject ? "PROJECT SNAPSHOT" : "ON GITHUB"}
              {(() => {
                const live = currentProject ? liveStats?.live : isLiveQuery(githubQuery);
                const why = currentProject
                  ? liveStats?.error
                  : githubQuery.error?.message;
                return (
                  <span
                    className="text-[10px] font-normal normal-case tracking-normal"
                    title={live ? "Fetched from GitHub just now" : (why ?? "Loading live numbers…")}
                  >
                    {live ? "● Live" : why ? (hasCachedLive(currentProject ? `repo:${currentProject.repo}` : "profile") ? "○ Last live value" : "○ Saved data") : "○ Loading…"}
                  </span>
                );
              })()}
            </h4>
            <div className="stats-row">
              {currentProject ? (
                <>
                  <div>
                    <strong>{liveStats?.stars ?? currentProject.stars}</strong>
                    <small>Stars</small>
                  </div>
                  <div>
                    <strong>{liveStats?.forks ?? currentProject.forks}</strong>
                    <small>Forks</small>
                  </div>
                  <div>
                    <strong>{(liveStats?.languages ?? currentProject.languages).length}</strong>
                    <small>Languages</small>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <strong>{github.public_repos}</strong>
                    <small>Repositories</small>
                  </div>
                  <div>
                    <strong>{github.followers}</strong>
                    <small>Followers</small>
                  </div>
                  <div>
                    <strong>10</strong>
                    <small>Featured</small>
                  </div>
                </>
              )}
            </div>
          </div>
          <div className="details-section">
            <h4>QUICK LINKS</h4>
            <a
              className="quick-link"
              href={currentProject?.url ?? profile.github}
              target="_blank"
              rel="noreferrer"
            >
              <span className="flex items-center gap-2">
                <Github size={14} />
                {currentProject ? "View repository" : "GitHub profile"}
              </span>
              <ArrowUpRight size={12} />
            </a>
            <a className="quick-link" href={profile.linkedin} target="_blank" rel="noreferrer">
              <span className="flex items-center gap-2">
                <Linkedin size={14} />
                LinkedIn profile
              </span>
              <ArrowUpRight size={12} />
            </a>
            <a
              className="quick-link"
              href={resume}
              target="_blank"
              rel="noreferrer"
              download="Sam_Wilson_Resume.pdf"
            >
              <span className="flex items-center gap-2">
                <Download size={14} />
                Download résumé
              </span>
              <ArrowUpRight size={12} />
            </a>
          </div>
          <div className="p-5">
            <Button asChild className="w-full text-xs">
              <Link to="/$section" params={{ section: "contact" }}>
                <MessageSquare size={14} /> Let’s build something <ArrowUpRight size={12} />
              </Link>
            </Button>
          </div>
        </aside>
      )}
    </div>
  );
}
function InfoRow({ Icon, label, value }: { Icon: typeof MapPin; label: string; value: string }) {
  return (
    <div className="info-row">
      <Icon strokeWidth={1.5} />
      <div>
        <small>{label}</small>
        <span>{value}</span>
      </div>
    </div>
  );
}
