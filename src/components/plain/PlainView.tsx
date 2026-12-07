import { ArrowUpRight, Compass, Github, GraduationCap, Linkedin, Mail, MapPin } from 'lucide-react';
import { STUDIO_CONTENT } from '../../data/studioContent';

interface PlainViewProps {
  onReturnToStudio: () => void;
}

export function PlainView({ onReturnToStudio }: PlainViewProps) {
  const { profile, projects, skills, achievements, experience, education } = STUDIO_CONTENT;

  return (
    <div
      className="min-h-screen w-full overflow-y-auto px-4 py-8 sm:px-8 sm:py-12"
      style={{ backgroundColor: 'var(--studio-cream)', color: 'var(--ui-text)' }}
    >
      <div className="mx-auto max-w-4xl space-y-10 pb-16">
        {/* Top Bar */}
        <header
          className="flex flex-col gap-5 rounded-3xl border-2 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
          style={{
            backgroundColor: 'var(--ui-surface-solid)',
            borderColor: 'var(--ui-border-strong)',
            boxShadow: 'var(--ui-shadow-tactile)',
          }}
        >
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold tracking-wide"
              style={{ backgroundColor: 'var(--accent-teal-soft)', color: 'var(--accent-teal-dark)' }}
            >
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {profile.location} • Plain Résumé View
            </div>
            <h1 className="font-display text-3xl font-semibold sm:text-4xl">{profile.name}</h1>
            <p className="text-base font-medium" style={{ color: 'var(--clay-rust)' }}>
              {profile.role} · {profile.company}
            </p>
            <p className="max-w-2xl text-sm leading-relaxed" style={{ color: 'var(--ui-text-muted)' }}>
              {profile.bio}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2 text-sm font-medium">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 transition-colors hover:opacity-85"
                style={{ borderColor: 'var(--ui-border)', backgroundColor: 'var(--studio-cream)' }}
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {profile.email}
              </a>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 transition-colors hover:opacity-85"
                style={{ borderColor: 'var(--ui-border)', backgroundColor: 'var(--studio-cream)' }}
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 transition-colors hover:opacity-85"
                style={{ borderColor: 'var(--ui-border)', backgroundColor: 'var(--studio-cream)' }}
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={profile.links.scholar}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 transition-colors hover:opacity-85"
                style={{ borderColor: 'var(--ui-border)', backgroundColor: 'var(--studio-cream)' }}
              >
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                Google Scholar
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={onReturnToStudio}
            className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 self-start rounded-2xl border-2 px-4 py-2.5 font-display text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 sm:self-center"
            style={{
              backgroundColor: 'var(--accent-teal)',
              borderColor: 'var(--ink-espresso)',
              boxShadow: 'var(--ui-shadow-tactile)',
            }}
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            Enter Home Studio
          </button>
        </header>

        {/* Projects */}
        <section aria-labelledby="plain-projects-heading" className="space-y-4">
          <div className="flex items-baseline justify-between">
            <h2 id="plain-projects-heading" className="font-display text-2xl font-semibold">
              Selected Projects
            </h2>
            <span className="text-xs font-medium" style={{ color: 'var(--ui-text-muted)' }}>
              Synced from unified Studio data
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-2xl border p-5"
                style={{
                  backgroundColor: 'var(--ui-surface-solid)',
                  borderColor: 'var(--ui-border)',
                }}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="rounded-full px-2.5 py-0.5 text-xs font-semibold"
                      style={{ backgroundColor: 'var(--studio-oat)', color: 'var(--ink-espresso)' }}
                    >
                      {project.shelfCategory}
                    </span>
                    <span className="font-mono text-xs" style={{ color: 'var(--ui-text-muted)' }}>
                      {project.year}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold">{project.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--ui-text-muted)' }}>
                    {project.summary}
                  </p>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md px-2 py-0.5 font-mono text-xs"
                        style={{
                          backgroundColor: 'var(--studio-cream)',
                          color: 'var(--ink-espresso-soft)',
                        }}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-3 text-xs font-semibold">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:underline"
                        style={{ color: 'var(--accent-teal)' }}
                      >
                        GitHub Repo <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:underline"
                        style={{ color: 'var(--clay-rust)' }}
                      >
                        Live Demo <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section aria-labelledby="plain-experience-heading" className="space-y-4">
          <h2 id="plain-experience-heading" className="font-display text-2xl font-semibold">
            Experience
          </h2>
          <div className="space-y-3">
            {experience.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border p-5"
                style={{
                  backgroundColor: 'var(--ui-surface-solid)',
                  borderColor: 'var(--ui-border)',
                }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg font-semibold">{item.role}</h3>
                    <p className="text-sm font-medium" style={{ color: 'var(--accent-teal-dark)' }}>
                      {item.organization} · {item.location}
                    </p>
                  </div>
                  <span className="font-mono text-xs" style={{ color: 'var(--ui-text-muted)' }}>
                    {item.period}
                  </span>
                </div>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed" style={{ color: 'var(--ui-text-muted)' }}>
                  {item.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Skills & Achievements 2-Column */}
        <div className="grid gap-6 md:grid-cols-2">
          <section aria-labelledby="plain-skills-heading" className="space-y-3">
            <h2 id="plain-skills-heading" className="font-display text-2xl font-semibold">
              Skills & Tools
            </h2>
            <div
              className="rounded-2xl border p-5"
              style={{
                backgroundColor: 'var(--ui-surface-solid)',
                borderColor: 'var(--ui-border)',
              }}
            >
              <ul className="space-y-2.5 text-sm">
                {skills.map((skill) => (
                  <li key={skill.id} className="flex items-center justify-between gap-2">
                    <span className="font-medium">{skill.name}</span>
                    <span
                      className="rounded-full px-2.5 py-0.5 font-mono text-xs"
                      style={{ backgroundColor: 'var(--studio-cream)', color: 'var(--ui-text-muted)' }}
                    >
                      {skill.experience}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section aria-labelledby="plain-awards-heading" className="space-y-3">
            <h2 id="plain-awards-heading" className="font-display text-2xl font-semibold">
              Achievements & Research
            </h2>
            <div
              className="rounded-2xl border p-5"
              style={{
                backgroundColor: 'var(--ui-surface-solid)',
                borderColor: 'var(--ui-border)',
              }}
            >
              <ul className="space-y-3 text-sm">
                {achievements.map((ach) => (
                  <li key={ach.id} className="space-y-0.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-semibold">{ach.title}</span>
                      <span className="font-mono text-xs" style={{ color: 'var(--ui-text-muted)' }}>
                        {ach.year}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--ui-text-muted)' }}>
                      {ach.issuer} — {ach.note}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        {/* Education */}
        <section aria-labelledby="plain-education-heading" className="space-y-3">
          <h2 id="plain-education-heading" className="font-display text-2xl font-semibold">
            Education
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {education.map((edu) => (
              <article
                key={edu.id}
                className="rounded-2xl border p-5"
                style={{
                  backgroundColor: 'var(--ui-surface-solid)',
                  borderColor: 'var(--ui-border)',
                }}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-semibold">{edu.degree}</h3>
                  <span className="font-mono text-xs" style={{ color: 'var(--ui-text-muted)' }}>
                    {edu.period}
                  </span>
                </div>
                <p className="text-sm font-medium" style={{ color: 'var(--clay-rust)' }}>
                  {edu.institution} · {edu.location}
                </p>
                <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--ui-text-muted)' }}>
                  Capstone: {edu.project}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
