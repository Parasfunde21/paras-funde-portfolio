import { useState } from 'react';

export const SectionHead = ({ n, label, title, muted, children }) => (
  <div className="head">
    <div className="num mono"><b>{n}</b><i />{label}</div>
    <h2>{title} <em>{muted}</em></h2>
    {children && <p>{children}</p>}
  </div>
);

export const Tags = ({ items }) => <div className="tags">{items.map((t) => <span key={t}>{t}</span>)}</div>;

const placeholder = (text) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 400'><rect width='640' height='400' fill='#0a1730'/><text x='320' y='207' font-family='sans-serif' font-size='28' text-anchor='middle' fill='#7cc8ff'>${text}</text></svg>`)}`;


export function Picture({ file, alt, label = 'Project image', className }) {
  const [failed, setFailed] = useState(null);
  const url = /^https?:\/\//.test(file.trim()) ? file.trim() : `${import.meta.env.BASE_URL}${file.trim()}`;
  return (
    <img className={className} alt={alt} referrerPolicy="no-referrer"
      onError={() => setFailed(url)}
      src={failed === url ? placeholder(label) : url} />
  );
}

// Soft light that follows the pointer across a card.
export const trackGlow = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
};

export const Card = ({ className = '', children }) => (
  <div className={`card ${className}`} onPointerMove={trackGlow}>{children}</div>
);
