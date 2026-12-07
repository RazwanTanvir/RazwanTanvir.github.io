import {
  ArrowUpRight,
  Check,
  Copy,
  DoorClosed,
  DoorOpen,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  RotateCcw,
  Shirt,
  X,
} from 'lucide-react';
import { useState } from 'react';
import {
  isWardrobeHatId,
  isWardrobeOutfitId,
  type WardrobeHatId,
  type WardrobeOutfitId,
} from '../../data/characterProfile';
import { STUDIO_CONTENT } from '../../data/studioContent';
import { CAMERA_PRESETS, type CameraFocusId } from '../../engine/cameraPresets';

interface ZoneDrawerShellProps {
  activeFocus: CameraFocusId;
  selectedProjectId: string | null;
  isWardrobeOpen: boolean;
  equippedOutfit: WardrobeOutfitId;
  equippedHat: WardrobeHatId;
  onToggleWardrobeOpen: () => void;
  onTryOnOutfit: (outfitId: WardrobeOutfitId) => void;
  onTryOnHat: (hatId: WardrobeHatId) => void;
  onResetOutfit: () => void;
  onSelectProject: (id: string | null) => void;
  onClose: () => void;
}

/**
 * Lightweight, WCAG-AA accessible Zone Preview Drawer anchored opposite the zoomed zone
 * so the illustrated room remains clearly visible alongside the content.
 * Designed as the clean structural hook for Phase 4's deep case-study & wardrobe modals.
 */
export function ZoneDrawerShell({
  activeFocus,
  selectedProjectId,
  isWardrobeOpen,
  equippedOutfit,
  equippedHat,
  onToggleWardrobeOpen,
  onTryOnOutfit,
  onTryOnHat,
  onResetOutfit,
  onSelectProject,
  onClose,
}: ZoneDrawerShellProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  if (activeFocus === 'full') return null;

  const preset = CAMERA_PRESETS[activeFocus];
  // Anchor drawer on the opposite horizontal side of left/right wall zones so the room stays unobstructed
  const dockLeftOnDesktop = activeFocus === 'wardrobe' || activeFocus === 'contact';
  const { profile, projects, skills, achievements, experience } = STUDIO_CONTENT;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <aside
      role="dialog"
      aria-label={`${preset.label} details`}
      className={`fixed bottom-20 z-30 flex max-h-[54vh] w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-3xl border-2 backdrop-blur-md md:bottom-24 md:max-h-none md:w-[380px] ${
        dockLeftOnDesktop ? 'left-3 md:left-5 md:top-[142px]' : 'right-3 md:right-5 md:top-24'
      }`}
      style={{
        backgroundColor: 'var(--ui-surface)',
        borderColor: 'var(--ui-border-strong)',
        boxShadow: 'var(--ui-shadow-soft)',
        color: 'var(--ui-text)',
      }}
    >
      {/* Header */}
      <div
        className="flex items-start justify-between gap-3 border-b px-5 py-4"
        style={{ borderColor: 'var(--ui-border)' }}
      >
        <div>
          <span
            className="inline-block rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide"
            style={{ backgroundColor: 'var(--accent-teal-soft)', color: 'var(--accent-teal-dark)' }}
          >
            Zone {preset.shortcut} · Preview
          </span>
          <h2 className="mt-1 font-display text-xl font-semibold">{preset.label}</h2>
          <p className="text-xs leading-snug" style={{ color: 'var(--ui-text-muted)' }}>
            {preset.description}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close zone drawer"
          className="cursor-pointer rounded-full p-1.5 transition-colors hover:bg-black/5"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4 text-sm">
        {activeFocus === 'desk' && (
          <>
            <div className="space-y-1.5">
              <p className="font-display text-base font-semibold">{profile.name}</p>
              <p className="text-xs font-semibold" style={{ color: 'var(--clay-rust)' }}>
                {profile.role} · {profile.company} ({profile.location})
              </p>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--ui-text-muted)' }}>
                {profile.bio}
              </p>
            </div>
            <div className="space-y-2 border-t pt-3" style={{ borderColor: 'var(--ui-border)' }}>
              <h3 className="font-display text-sm font-semibold">Recent Experience</h3>
              {experience.map((exp) => (
                <div
                  key={exp.id}
                  className="rounded-2xl border p-3"
                  style={{ backgroundColor: 'var(--studio-cream)', borderColor: 'var(--ui-border)' }}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-semibold text-xs">{exp.role}</span>
                    <span className="font-mono text-[10px]" style={{ color: 'var(--ui-text-muted)' }}>
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-[11px] font-medium" style={{ color: 'var(--accent-teal-dark)' }}>
                    {exp.organization}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}

        {activeFocus === 'shelves' && (
          <div className="space-y-2.5">
            {projects.map((project) => {
              const highlighted = selectedProjectId === project.id;
              return (
                <article
                  key={project.id}
                  onClick={() => onSelectProject(highlighted ? null : project.id)}
                  className="cursor-pointer rounded-2xl border-2 p-3.5 transition-all"
                  style={{
                    backgroundColor: highlighted ? 'var(--accent-teal-soft)' : 'var(--studio-cream)',
                    borderColor: highlighted ? 'var(--accent-teal)' : 'var(--ui-border)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-semibold">{project.title}</span>
                    <span
                      className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                      style={{ backgroundColor: 'var(--studio-oat)' }}
                    >
                      {project.shelfCategory}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ui-text-muted)' }}>
                    {project.summary}
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    {project.tools.map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-white/75 px-1.5 py-0.5 font-mono text-[10px]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  {(project.repoUrl || project.liveUrl) && (
                    <div className="mt-2.5 flex items-center gap-3 text-xs font-semibold">
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 hover:underline"
                          style={{ color: 'var(--accent-teal-dark)' }}
                        >
                          GitHub <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 hover:underline"
                          style={{ color: 'var(--clay-rust)' }}
                        >
                          Live Demo <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {activeFocus === 'wardrobe' && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleWardrobeOpen}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 px-3 py-2 font-display text-xs font-semibold transition-colors"
                style={{
                  backgroundColor: 'var(--studio-cream)',
                  borderColor: 'var(--ui-border-strong)',
                }}
              >
                {isWardrobeOpen ? (
                  <>
                    <DoorClosed className="h-4 w-4" aria-hidden="true" /> Close Doors
                  </>
                ) : (
                  <>
                    <DoorOpen className="h-4 w-4" aria-hidden="true" /> Open Doors
                  </>
                )}
              </button>

              {(equippedOutfit !== 'default' || equippedHat !== 'none') && (
                <button
                  type="button"
                  onClick={onResetOutfit}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-2xl border-2 px-3 py-2 font-display text-xs font-semibold transition-colors hover:bg-black/5"
                  style={{
                    backgroundColor: 'var(--studio-oat)',
                    borderColor: 'var(--ui-border-strong)',
                  }}
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset
                </button>
              )}
            </div>

            <div className="space-y-2">
              {skills.map((skill) => {
                const outfitId = isWardrobeOutfitId(skill.id) ? skill.id : null;
                const hatId = isWardrobeHatId(skill.id) ? skill.id : null;
                const isWearing =
                  (outfitId !== null && equippedOutfit === outfitId) ||
                  (hatId !== null && equippedHat === hatId);

                return (
                  <div
                    key={skill.id}
                    className="flex items-center justify-between gap-2 rounded-2xl border px-3 py-2.5"
                    style={{
                      backgroundColor: isWearing ? 'var(--accent-teal-soft)' : 'var(--studio-cream)',
                      borderColor: isWearing ? 'var(--accent-teal)' : 'var(--ui-border)',
                    }}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className="h-3 w-3 shrink-0 rounded-full border border-black/20"
                        style={{ backgroundColor: skill.accentColor }}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold">{skill.name}</p>
                        <p className="text-[10px] capitalize" style={{ color: 'var(--ui-text-muted)' }}>
                          {skill.compartment} · {skill.experience}
                        </p>
                      </div>
                    </div>

                    {outfitId !== null ? (
                      <button
                        type="button"
                        onClick={() => onTryOnOutfit(outfitId)}
                        className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-xl border px-2.5 py-1 font-display text-[11px] font-semibold transition-transform hover:-translate-y-0.5"
                        style={{
                          backgroundColor: isWearing ? 'var(--accent-teal)' : 'var(--ui-surface-solid)',
                          borderColor: isWearing ? 'var(--ink-espresso)' : 'var(--ui-border-strong)',
                          color: isWearing ? '#ffffff' : 'var(--ink-espresso)',
                        }}
                      >
                        <Shirt className="h-3 w-3" aria-hidden="true" />
                        {isWearing ? 'Wearing' : 'Try On'}
                      </button>
                    ) : hatId !== null ? (
                      <button
                        type="button"
                        onClick={() => onTryOnHat(hatId)}
                        className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-xl border px-2.5 py-1 font-display text-[11px] font-semibold transition-transform hover:-translate-y-0.5"
                        style={{
                          backgroundColor: isWearing ? 'var(--accent-teal)' : 'var(--ui-surface-solid)',
                          borderColor: isWearing ? 'var(--ink-espresso)' : 'var(--ui-border-strong)',
                          color: isWearing ? '#ffffff' : 'var(--ink-espresso)',
                        }}
                      >
                        <GraduationCap className="h-3 w-3" aria-hidden="true" />
                        {isWearing ? 'Wearing' : 'Try Cap'}
                      </button>
                    ) : (
                      <span className="shrink-0 font-mono text-[11px]" style={{ color: 'var(--ui-text-muted)' }}>
                        {skill.tier}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeFocus === 'wall' && (
          <div className="space-y-2.5">
            {achievements.map((ach) => (
              <div
                key={ach.id}
                className="rounded-2xl border p-3"
                style={{ backgroundColor: 'var(--studio-cream)', borderColor: 'var(--ui-border)' }}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-xs font-semibold">{ach.title}</span>
                  <span className="font-mono text-[10px]" style={{ color: 'var(--ui-text-muted)' }}>
                    {ach.year}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] font-medium" style={{ color: 'var(--clay-rust)' }}>
                  {ach.issuer}
                </p>
                <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ui-text-muted)' }}>
                  {ach.note}
                </p>
              </div>
            ))}
          </div>
        )}

        {activeFocus === 'contact' && (
          <div className="space-y-3">
            <p className="text-xs leading-relaxed" style={{ color: 'var(--ui-text-muted)' }}>
              {profile.availability}. Drop a note directly or connect via any channel below.
            </p>
            <div
              className="flex items-center justify-between gap-2 rounded-2xl border-2 px-3 py-2.5"
              style={{ backgroundColor: 'var(--studio-cream)', borderColor: 'var(--ui-border-strong)' }}
            >
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 truncate text-xs font-semibold"
              >
                <Mail className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-teal)' }} aria-hidden="true" />
                <span className="truncate">{profile.email}</span>
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-xl px-2.5 py-1 text-[11px] font-semibold text-white"
                style={{ backgroundColor: 'var(--accent-teal)' }}
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" /> Copy
                  </>
                )}
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs font-semibold">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1 rounded-2xl border p-3 transition-colors hover:bg-black/5"
                style={{ backgroundColor: 'var(--studio-cream)', borderColor: 'var(--ui-border)' }}
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1 rounded-2xl border p-3 transition-colors hover:bg-black/5"
                style={{ backgroundColor: 'var(--studio-cream)', borderColor: 'var(--ui-border)' }}
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={profile.links.scholar}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1 rounded-2xl border p-3 transition-colors hover:bg-black/5"
                style={{ backgroundColor: 'var(--studio-cream)', borderColor: 'var(--ui-border)' }}
              >
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                Scholar
              </a>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
