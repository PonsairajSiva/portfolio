import { ArrowUpRight, ChevronDown, ClipboardCheck, Layers3, LifeBuoy, Receipt, Tags, Workflow } from 'lucide-react';
import { profile, projects } from '../data/content';
import PipelineDemo from './PipelineDemo';
import Reveal from './Reveal';

const icons = {
  p2p: Workflow,
  cashflow: Receipt,
  'price-markdown': Tags,
  helpdesk: LifeBuoy,
  'pr-tracking': ClipboardCheck,
  kodierp: Layers3,
};

function ProjectCard({ project, delay }) {
  const { id, name, subtitle, description, contributions, preview, stack = [], links = {} } = project;
  const Icon = icons[id] || Workflow;
  return (
    <Reveal as="article" delay={delay} className="project-card flex flex-col rounded-[1.5rem] border border-line">
      {preview && (
        <div className="project-preview mx-3 mt-3 overflow-hidden rounded-[1rem] border border-line p-4" data-project={id} aria-hidden="true">
          <div className="project-preview-title flex items-center gap-2 text-sm font-medium">
            <Icon size={16} />
            {preview[0]}
          </div>
          <div className="mt-5 space-y-3">
            {preview.slice(1).map((label) => (
              <div key={label} className="project-preview-row flex items-center justify-between gap-3 rounded-lg border border-line px-3 py-2 text-xs text-ink">
                {label}
                <span className="project-preview-mark" />
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        {!preview && (
          <div className="project-icon mb-5 grid h-11 w-11 place-items-center rounded-xl border border-line text-signal">
            <Icon size={21} aria-hidden="true" />
          </div>
        )}
        <h3 className="font-display text-2xl font-semibold leading-tight tracking-tight">{name}</h3>
        <p className="mt-2 text-sm font-medium text-signal">{subtitle}</p>
        <p className="mt-4 flex-1 leading-relaxed text-muted">{description}</p>
        {contributions?.length > 0 && (
          <ul aria-label="My contributions" className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
            {contributions.map(({ title, text }) => (
              <li key={title}><strong className="font-semibold text-ink">{title}:</strong> {text}</li>
            ))}
          </ul>
        )}
        {stack.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${name} tech stack`}>
            {stack.map((tech) => <li key={tech} className="chip">{tech}</li>)}
          </ul>
        )}
        {(links.live || links.repo) && (
          <div className="mt-5 flex flex-wrap gap-4 text-sm">
            {[[links.live, 'Live demo'], [links.repo, 'Source code']].map(([url, label]) => url && (
              <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-signal">
                {label} <ArrowUpRight size={15} aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section border-t border-line" aria-labelledby="projects-title">
      <div className="container-page">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="projects-title" className="section-title">Projects</h2>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            GitHub <ArrowUpRight size={17} aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </Reveal>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => <ProjectCard key={project.id} project={project} delay={(index % 3) * 85} />)}
        </div>
        <details className="group mt-5 rounded-[1.25rem] border border-line bg-surface">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 p-4 font-medium sm:px-6">
            Try the sample approval workflow
            <ChevronDown size={19} aria-hidden="true" className="transition-transform group-open:rotate-180" />
          </summary>
          <div className="border-t border-line p-3 sm:p-5">
            <PipelineDemo />
          </div>
        </details>
      </div>
    </section>
  );
}
