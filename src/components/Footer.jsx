import { profile } from '../data/content.js';
import { Mail, Phone, Pin } from './icons.jsx';

const tape = ['Full stack', 'React', 'TypeScript', 'Node.js', 'FastAPI', 'Docker', 'Applied AI', '100+ LeetCode', '9.44 CGPA', 'Open to relocation'];

export default function Footer() {
  return (
    <footer className="foot">
      <div className="cols pad">
        <div><h3>◉ Paras Funde</h3><p>Full-stack developer.<br />Web apps, reliable backends and applied AI.</p><span className="pill mono"><i />Open to work</span></div>
        <nav aria-label="Explore"><span className="mono">Explore</span><a href="#about-me">About</a><a href="#projects">Projects</a><a href="#skills">Skills</a><a href="#achievements">Achievements</a><a href="#certifications">Certifications</a></nav>
        <nav aria-label="Projects"><span className="mono">Projects</span><a href="#projects">PulseOps</a><a href="#projects">Adaptive Hybrid RAG</a><a href="#projects">StayNest</a></nav>
        <div>
          <span className="mono">Contact</span>
          <div className="icons">
            <a href={`mailto:${profile.email}`} aria-label="Email"><Mail /></a>
            <a href={`tel:${profile.phoneRaw}`} aria-label="Phone"><Phone /></a>
            <span title="Nagpur, Maharashtra"><Pin /></span>
          </div>
          <p>Nagpur, Maharashtra<br />Open to relocation</p>
          <div className="cta"><a className="btn w" href="#contact">Contact me ↗</a><a className="btn" href="#projects">My work ↗</a></div>
        </div>
      </div>
      <div className="huge" aria-hidden="true">Paras</div>
      <div className="tape mono" aria-hidden="true"><div>{[...tape, ...tape].map((t, i) => <span key={i}>{t} ✦</span>)}</div></div>
      <p className="legal">© 2026 Paras Funde</p>
    </footer>
  );
}
