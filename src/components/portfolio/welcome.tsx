import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Check,
  Code2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import portrait from "@/assets/portrait.png";
import resume from "@/assets/resume.pdf";
import { profile } from "@/data/profile";
import { FeaturedCard } from "./featured-card";
export function Welcome() {
  return (
    <div className="welcome">
      <div className="welcome-profile">
        <div className="portrait-wrap">
          <img className="avatar hero-avatar" src={portrait} alt="Sam Wilson" />
          <span className="portrait-status">
            <Check size={11} strokeWidth={3} />
          </span>
        </div>
        <div className="eyebrow">
          <span className="status-dot" /> BUILDING IDEAS INTO REALITY
        </div>
        <h1>
          Hey, I’m <span>Sam Wilson.</span>
        </h1>
        <p className="welcome-subtitle">
          AI & ML Developer <span className="text-muted-foreground mx-2">/</span> CSE Student
        </p>
        <p className="welcome-description">
          I build intelligent systems and thoughtful digital experiences.
          <br className="hidden sm:block" /> From AI assistants to real-time apps — curiosity drives
          every line of code.
        </p>
        <div className="hero-actions">
          <Button asChild className="hero-cta">
            <Link to="/projects/$slug" params={{ slug: "nova-ai" }}>
              <Code2 size={15} /> Explore my work <ArrowRight size={14} />
            </Link>
          </Button>
          <Button asChild variant="outline" className="hero-cta">
            <a href={resume} download="Sam_Wilson_Resume.pdf" target="_blank" rel="noreferrer">
              <Download size={14} /> Download résumé
            </a>
          </Button>
        </div>
        <div className="social-links">
          <a href={profile.github} target="_blank" rel="noreferrer">
            <Github size={14} /> GitHub <ArrowUpRight size={10} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={14} /> LinkedIn <ArrowUpRight size={10} />
          </a>
          <a href={`mailto:${profile.email}`}>
            <Mail size={14} /> Email me <ArrowUpRight size={10} />
          </a>
        </div>
      </div>
      <div className="focus-strip">
        <Sparkles size={14} />
        <strong>Currently exploring</strong>
        <span>Generative AI</span>
        <span>·</span>
        <span>Computer Vision</span>
        <span>·</span>
        <span>Intelligent Automation</span>
      </div>
      <div className="section-heading">
        <div>
          <h2>Featured projects</h2>
          <p>A few things I’ve been building.</p>
        </div>
        <Button asChild variant="link" size="sm">
          <Link to="/$section" params={{ section: "projects" }}>
            View all 10 <ArrowRight size={12} />
          </Link>
        </Button>
      </div>
      <div className="featured-grid">
        {[0, 1, 2].map((index) => (
          <FeaturedCard key={index} index={index} />
        ))}
      </div>
      <div className="flex items-center justify-center gap-2 mt-6 text-muted-foreground text-[9px]">
        <span className="status-dot" /> Made with curiosity. Built to make a difference.
      </div>
    </div>
  );
}
