import { useRef } from 'react';
import { projects, profile } from '../data/content.js';
import { SectionHead, Tags, Picture, Card } from './ui.jsx';

function CaseStudy({ project: p, dialogRef }) {
  const close = () => {
    const d = dialogRef.current;
    d.classList.add('bye');
    setTimeout(() => { d.close(); d.classList.remove('bye'); }, 280);
  };
  return (
    <dialog ref={dialogRef} aria-label={`${p.title} case study`}
      onCancel={(e) => { e.preventDefault(); close(); }}
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
        if (e.target === e.currentTarget && outside) close();
      }}>
      <div className="dhead"><h3>{p.title}</h3><button type="button" onClick={close}>Close</button></div>
      <Picture className="shot" file={p.image} alt={`${p.title} screenshot`} />
      <h4>Overview</h4><p>{p.overview}</p>
      <h4>The problem</h4><p>{p.problem}</p>
      <h4>How it works</h4><ol className="flow">{p.flow.map((x) => <li key={x}>{x}</li>)}</ol>
      <h4>What was built</h4><ul>{p.built.map((x) => <li key={x}>{x}</li>)}</ul>
      <h4>Skills and how they're used</h4>
      <dl>{p.skills.map(([name, use]) => <div key={name}><dt>{name}</dt><dd>{use}</dd></div>)}</dl>
      <h4>Why it matters</h4><p>{p.why}</p>
    </dialog>
  );
}

function ProjectCard({ project: p }) {
  const dialogRef = useRef(null);
  return (
    <>
      <Card className="w6">
        <div className="split">
          <Picture className="shot" file={p.image} alt={`${p.title} screenshot`} />
          <div>
            <span className="type mono">{p.label}</span>
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
            <ul className="pts">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
            <Tags items={p.tags} />
            <button className="btn w" type="button" onClick={() => dialogRef.current.showModal()}>Case study ↗</button>
            <a className="more" href={`${profile.github}/${p.repo}`} target="_blank" rel="noopener noreferrer">View code</a>
          </div>
        </div>
      </Card>
      <CaseStudy project={p} dialogRef={dialogRef} />
    </>
  );
}

export default function Projects() {
  return (
    <section className="block pad" id="projects">
      <SectionHead n="04" label="Projects" title="Selected work," muted="explained in depth.">
        Open a case study for the problem, the flow, what was built and how each skill is used.
      </SectionHead>
      <div className="bento">{projects.map((p) => <ProjectCard key={p.id} project={p} />)}</div>
    </section>
  );
}
