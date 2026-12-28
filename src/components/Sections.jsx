import { skills, achievements, certifications, profile } from '../data/content.js';
import { SectionHead, Tags, Picture, Card } from './ui.jsx';

export const Skills = () => (
  <section className="block pad" id="skills">
    <SectionHead n="05" label="Skills" title="The tools" muted="behind the work." />
    <div className="bento">
      {Object.entries(skills).map(([group, items]) => <Card key={group}><h3>{group}</h3><Tags items={items} /></Card>)}
    </div>
  </section>
);

export const Background = () => (
  <section className="block pad" id="background">
    <SectionHead n="06" label="Background" title="Education" muted="and strengths." />
    <div className="bento">
      <Card><Picture className="face" file="photo.jpeg" alt="Paras Funde" label="Photo" /><p>Based in Nagpur. Open to relocation across India.</p></Card>
      <Card className="w4"><h3>Professional summary</h3>
        <p>Final-year Computer Science and Engineering student with a 9.44 CGPA, seeking Software Engineering and Full-Stack Developer roles.</p>
        <p>I build applications with React, TypeScript, Node.js and FastAPI. My work spans a DevOps observability platform, a retrieval-augmented AI framework and a MERN travel platform. I lead a 4-member project team and own its RAG pipeline.</p></Card>
      <Card className="w3"><h3>What I bring</h3>
        <p><b>Full-stack delivery.</b> Interfaces, APIs, authentication and databases.</p>
        <p><b>Reliability.</b> Background jobs, retries, monitoring and CI.</p>
        <p><b>Ownership.</b> Leading a team while building its core pipeline.</p></Card>
      <Card className="w3"><h3>Education</h3>
        <p><b>B.Tech, Computer Science &amp; Engineering</b>, 2027<br />G H Raisoni College of Engineering &amp; Management, Nagpur. CGPA 9.44/10</p>
        <p>HSC, Vidya Niketan Junior College: 80% (2023)<br />SSC, Vidya Niketan High School: 93.4% (2021)</p></Card>
    </div>
  </section>
);

export const Achievements = () => (
  <section className="block pad" id="achievements">
    <SectionHead n="07" label="Achievements" title="Recognition" muted="and practice." />
    <div className="bento">
      {achievements.map(([big, title, text]) => <Card key={title}><div className="big">{big}</div><h3>{title}</h3><p>{text}</p></Card>)}
    </div>
  </section>
);

export const Certifications = () => (
  <section className="block pad" id="certifications">
    <SectionHead n="08" label="Certifications" title="Learning" muted="beyond the syllabus." />
    <div className="bento">
      {certifications.map(([title, by]) => <Card key={title} className="w3"><h3>{title}</h3><p>{by}</p></Card>)}
    </div>
  </section>
);

export const Opportunity = () => (
  <section className="block pad" id="next">
    <div className="next">
      <div>
        <SectionHead n="09" label="Open to opportunities" title="Ready to build" muted="with your team.">
          Graduating in 2027 and seeking Software Engineering and Full-Stack Developer roles, with relocation anywhere in India.
        </SectionHead>
        <div className="cta"><a className="btn w" href="#contact">Contact me ↗</a><a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></div>
      </div>
      <div className="halo" aria-hidden="true" />
    </div>
  </section>
);
