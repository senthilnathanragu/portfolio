import type { ReactNode } from 'react';
import { about, credentials, experience, profile, projects, skills } from '../data';
import Card, { Tags } from './Card';
import { Icons } from './Icons';

/** Turns "**bold**" segments into highlighted spans. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith('**') ? (
          <span key={i} className="hl">
            {part.slice(2, -2)}
          </span>
        ) : (
          part
        )
      )}
    </>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <div className="section-title">
      <h2>{children}</h2>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="section" aria-label="About me">
      <SectionTitle>About</SectionTitle>
      {about.map((p, i) => (
        <p key={i} className="body">
          <Rich text={p} />
        </p>
      ))}
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="section" aria-label="Work experience">
      <SectionTitle>Experience</SectionTitle>
      <ol className="list">
        {experience.map((job) => (
          <li key={job.role + job.company}>
            <Card
              meta={job.period}
              title={`${job.role} · ${job.company}`}
              url={job.url}
              description={job.description}
              tags={job.tags}
            />
          </li>
        ))}
      </ol>
      <a className="cta" href={profile.resumeUrl} target="_blank" rel="noreferrer noopener">
        View Full Résumé <span className="arrow">{Icons.arrow}</span>
      </a>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section" aria-label="Selected projects">
      <SectionTitle>Projects</SectionTitle>
      <ul className="list">
        {projects.map((p) => (
          <li key={p.title}>
            <Card
              meta={p.status && <span className="status">{p.status}</span>}
              title={p.title}
              url={p.url}
              description={p.description}
              tags={p.tags}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="section" aria-label="Skills and credentials">
      <SectionTitle>Skills</SectionTitle>
      <div className="skills">
        {skills.map((g) => (
          <div key={g.group} className="skill-group">
            <h3>{g.group}</h3>
            <Tags tags={g.items} />
          </div>
        ))}
      </div>

      <h3 className="sub-heading">Education &amp; Certifications</h3>
      <ul className="creds">
        {credentials.map((c) => (
          <li key={c.title}>
            <span className="cred-period">{c.period}</span>
            <div>
              <p className="cred-title">{c.title}</p>
              <p className="cred-org">
                {c.org}
                {c.note && ` · ${c.note}`}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <p>
        Designed and built by {profile.name} with React, TypeScript and Vite. Layout inspired by{' '}
        <a href="https://brittanychiang.com" target="_blank" rel="noreferrer noopener">
          Brittany Chiang
        </a>
        . Text set in Inter.
      </p>
    </footer>
  );
}
