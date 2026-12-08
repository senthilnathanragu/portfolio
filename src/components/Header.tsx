import { profile, socials } from '../data';
import type { NavSection } from '../types';
import { Icons } from './Icons';

interface HeaderProps {
  sections: NavSection[];
  active: string;
}

export default function Header({ sections, active }: HeaderProps) {
  return (
    <header className="header">
      <div>
        <h1 className="name">
          <a href="/">{profile.name}</a>
        </h1>
        <h2 className="title">{profile.title}</h2>
        <p className="tagline">{profile.tagline}</p>

        <nav className="nav" aria-label="In-page jump links">
          <ul>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className={active === s.id ? 'active' : ''}>
                  <span className="nav-line" />
                  <span className="nav-text">{s.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <ul className="socials" aria-label="Social media">
        {socials.map((s) => (
          <li key={s.label}>
            <a
              href={s.href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={s.label}
              title={s.label}
            >
              {Icons[s.icon]}
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
