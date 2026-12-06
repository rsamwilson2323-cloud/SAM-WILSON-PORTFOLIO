import { useState } from "react";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Phone,
  Mail,
  MessageCircle,
  Code2,
  Search,
  GraduationCap,
  MapPin,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile, skills, experience, sections } from "@/data/profile";
import projects from "@/data/projects.json";
import resume from "@/assets/resume.pdf";
import { useGithubProfile } from "@/services/github";
import { FeaturedCard } from "./featured-card";
export function SectionPage({ section }: { section: string }) {
  const [search, setSearch] = useState("");
  const { data: github, isFetching, isError } = useGithubProfile();
  const selected = sections.find((s) => s.id === section);
  const title =
    selected?.title ??
    (section === "projects" ? "Projects, built with purpose." : "Page not found");
  return (
    <div className="content-page">
      <span className="eyebrow">
        {section === "projects" ? "THE PROJECT COLLECTION" : "BEYOND THE CODE"}
      </span>
      <h1 className="page-title">{title}</h1>
      <p className="page-description">
        {selected?.subtitle ??
          (section === "projects"
            ? "Ten projects. Different challenges. The same drive to build something useful."
            : "This workspace does not exist.")}
      </p>
      {section === "projects" && (
        <>
          <div className="search-box max-w-md mb-7">
            <Search size={15} />
            <input
              aria-label="Search all projects"
              placeholder="Search projects or technologies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="featured-grid">
            {projects.map((p, i) =>
              `${p.title} ${p.stack.join(" ")} ${p.category}`
                .toLowerCase()
                .includes(search.toLowerCase()) ? (
                <FeaturedCard key={p.slug} index={i} />
              ) : null,
            )}
          </div>
          {!projects.some((p) =>
            `${p.title} ${p.stack.join(" ")} ${p.category}`
              .toLowerCase()
              .includes(search.toLowerCase()),
          ) && <div className="empty-state">No projects match your search.</div>}
        </>
      )}
      {section === "about" && (
        <>
          <h2 className="overview-title mt-8">Curiosity is where it starts.</h2>
          <p className="page-description">{profile.summary}</p>
          <p className="page-description">
            My work connects full-stack development with computer vision, generative AI, automation
            and connected hardware. From a voice-first desktop assistant to local-network
            communication tools, I enjoy understanding the whole system — and making it work for the
            people using it.
          </p>
          <h2 className="overview-title">What I’m drawn to</h2>
          <div className="details-tags">
            {[
              "Artificial Intelligence",
              "Machine Learning",
              "Computer Vision",
              "Full Stack Development",
              "Generative AI",
              "Robotics",
              "Internet of Things",
            ].map((s) => (
              <span key={s} className="chip">
                {s}
              </span>
            ))}
          </div>
          <Button asChild variant="outline" className="mt-8">
            <a href={resume} target="_blank" rel="noreferrer" download="Sam_Wilson_Resume.pdf">
              <Download size={14} />
              Read my résumé
            </a>
          </Button>
        </>
      )}
      {section === "skills" && (
        <>
          <div className="search-box max-w-md">
            <Search size={14} />
            <input
              aria-label="Search skills"
              placeholder="Find a skill or technology..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="skills-grid">
            {skills.map((g) => {
              const items = g.items.filter((s) =>
                `${s} ${g.category}`.toLowerCase().includes(search.toLowerCase()),
              );
              return items.length > 0 ? (
                <div className="skill-group" key={g.category}>
                  <h3>
                    <Code2 size={17} />
                    {g.category}
                  </h3>
                  <div className="details-tags">
                    {items.map((s) => (
                      <span className="chip" key={s}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null;
            })}
          </div>
          {!skills.some((g) =>
            g.items.some((s) => `${s} ${g.category}`.toLowerCase().includes(search.toLowerCase())),
          ) && <div className="empty-state">No skills match your search.</div>}
        </>
      )}
      {section === "experience" && (
        <div className="timeline">
          <div className="timeline-item">
            <small>Completion shared · 8 Oct 2026</small>
            <h3>AI for Robotics Intern</h3>
            <h4>Pantech Prolabs India Pvt. Ltd.</h4>
            <p>
              Completed a 30-day internship exploring the integration of artificial intelligence
              with robotics and practical intelligent systems.
            </p>
          </div>
          {experience.map((e) => (
            <div className="timeline-item" key={e.company}>
              <small>{e.date}</small>
              <h3>{e.title}</h3>
              <h4>{e.company}</h4>
              <p>{e.detail}</p>
            </div>
          ))}
        </div>
      )}
      {section === "education" && (
        <div className="timeline">
          <div className="timeline-item">
            <small>2025 – Present</small>
            <GraduationCap size={28} className="text-primary mt-5" />
            <h3>B.E. CSE (AI & ML)</h3>
            <p>Christ The King Engineering College</p>
            <p className="flex items-center gap-2">
              <MapPin size={14} />
              Coimbatore, Tamil Nadu, India
            </p>
          </div>
        </div>
      )}
      {section === "github" && (
        <>
          <div className="flex items-center gap-4 mt-8">
            <Github size={39} className="text-primary" />
            <div>
              <h2 className="overview-title m-0">{github.name}</h2>
              <p className="text-muted-foreground text-xs mt-2">@{github.login}</p>
            </div>
          </div>
          <p className="page-description mt-5">{github.bio}</p>
          <div className="stats-row max-w-md my-8">
            <div>
              <strong>{github.public_repos}</strong>
              <small>Public repositories</small>
            </div>
            <div>
              <strong>{github.followers}</strong>
              <small>Followers</small>
            </div>
            <div>
              <strong>{github.following}</strong>
              <small>Following</small>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button asChild>
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github size={14} />
                Visit GitHub <ArrowUpRight size={13} />
              </a>
            </Button>
            <span className="text-muted-foreground text-[10px]">
              {isFetching
                ? "Refreshing profile…"
                : isError
                  ? "Saved profile · GitHub unavailable"
                  : "Live public profile"}
            </span>
          </div>
          <div className="section-heading">
            <h2>Featured repositories</h2>
          </div>
          <div className="featured-grid">
            {projects.map((p, i) => (
              <FeaturedCard key={p.slug} index={i} />
            ))}
          </div>
        </>
      )}
      {section === "linkedin" && (
        <>
          <Linkedin size={38} className="text-cyan mt-8" />
          <h2 className="overview-title">Sam Wilson</h2>
          <p className="page-description">
            AI Innovator & Software Developer | Computer Vision | Intelligent Systems | Turning
            Ideas into Working Products
          </p>
          <p className="page-description">{profile.summary}</p>
          <h2 className="overview-title">Education & interests</h2>
          <p className="page-description">
            B.E. CSE (AI & ML)
            <br />
            Christ The King Engineering College, Coimbatore
          </p>
          <div className="details-tags">
            {[
              "Computer Vision",
              "Intelligent Systems",
              "Automation",
              "Robotics",
              "Full Stack Development",
            ].map((s) => (
              <span className="chip" key={s}>
                {s}
              </span>
            ))}
          </div>
          <Button asChild className="mt-8">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={14} />
              Connect on LinkedIn <ArrowUpRight size={13} />
            </a>
          </Button>
        </>
      )}
      {section === "contact" && <Contact />}
    </div>
  );
}
function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  return (
    <>
      <p className="page-description mt-6">
        Have an idea, an opportunity, or just something interesting to share? I’d love to hear from
        you.
      </p>
      <div className="info-row">
        <Mail />
        <div>
          <small>Email</small>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
      </div>
      <div className="info-row">
        <Phone />
        <div>
          <small>Phone</small>
          <a href={`tel:${profile.phone}`}>+91 {profile.phone}</a>
        </div>
      </div>
      <div className="contact-links">
        <Button asChild>
          <a href={profile.whatsapp} target="_blank" rel="noreferrer">
            <MessageCircle size={15} />
            WhatsApp me
          </a>
        </Button>
        <Button asChild variant="outline">
          <a href={`tel:${profile.phone}`}>
            <Phone size={14} />
            Call me
          </a>
        </Button>
        <Button asChild variant="outline">
          <a href={`mailto:${profile.email}`}>
            <Mail size={14} />
            Send email
          </a>
        </Button>
        <Button asChild variant="ghost" size="icon" title="LinkedIn">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="Contact on LinkedIn"
          >
            <Linkedin size={17} />
          </a>
        </Button>
        <Button asChild variant="ghost" size="icon" title="GitHub">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="Contact on GitHub">
            <Github size={17} />
          </a>
        </Button>
      </div>
      <form
        className="message-form"
        onSubmit={(e) => {
          e.preventDefault();
          window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio inquiry from ${name}`)}&body=${encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`)}`;
        }}
      >
        <h2 className="overview-title">Start a conversation</h2>
        <label>
          Your name
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            placeholder="Your name"
          />
        </label>
        <label>
          Your email
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            placeholder="you@example.com"
          />
        </label>
        <label>
          Your message
          <textarea
            required
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="What do you have in mind?"
          />
        </label>
        <Button type="submit">
          <Mail size={14} />
          Compose email <ArrowUpRight size={13} />
        </Button>
      </form>
    </>
  );
}
