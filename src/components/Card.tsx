import type { ReactNode } from 'react';
import { Icons } from './Icons';

interface CardProps {
  meta: ReactNode;
  title: string;
  url?: string;
  description: string;
  tags: string[];
}

export function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="tags" aria-label="Technologies used">
      {tags.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

/** Hover card used for both Experience and Projects. The whole card is clickable when `url` is set. */
export default function Card({ meta, title, url, description, tags }: CardProps) {
  const heading = (
    <>
      <span className="card-overlay" />
      {title}
      {url && <span className="arrow">{Icons.arrow}</span>}
    </>
  );

  return (
    <div className="card">
      <div className="card-bg" />
      <header className="card-meta">{meta}</header>
      <div className="card-body">
        <h3 className="card-title">
          {url ? (
            <a className="card-link" href={url} target="_blank" rel="noreferrer noopener">
              {heading}
            </a>
          ) : (
            <span className="card-link">{heading}</span>
          )}
        </h3>
        <p className="card-desc">{description}</p>
        <Tags tags={tags} />
      </div>
    </div>
  );
}
