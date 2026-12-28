import useStory from '../hooks/useStory.js';
import { Picture } from './ui.jsx';

const Panel = ({ tag, title, children }) => (
  <div className="panel"><span className="mono">{tag}</span><b>{title}</b>{children}</div>
);
const List = ({ items }) => <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>;
const Num = ({ n, label }) => <div className="num mono"><b>{n}</b><i />{label}</div>;

export default function Story() {
  useStory();
  return (
    <div className="story">
      <span id="about-me" style={{ position: 'absolute', top: '100vh' }} />
      <div className="stage">
        <canvas id="ring" aria-hidden="true" />
        <div className="panels" aria-hidden="true">
          <Panel tag="Developer profile" title="Paras Funde">
            <div className="tiles"><span><i>9.44</i>CGPA</span><span><i>100+</i>problems solved</span><span><i>2027</i>graduating</span></div>
          </Panel>
          <Panel tag="PulseOps · observability" title="Health checks">
            <List items={['Jobs queued with Redis and BullMQ', 'Up to 3 retries with backoff', 'Metrics in Prometheus and Grafana']} />
          </Panel>
          <Panel tag="Adaptive RAG · retrieval" title="Per-query weights">
            BM25 keyword<div className="bar"><i /></div>Dense meaning<div className="bar"><i style={{ animationDirection: 'alternate-reverse' }} /></div>
          </Panel>
          <Panel tag="StayNest · travel" title="Stay and eat nearby">
            <List items={['Accommodation discovery', 'Nearby restaurants', 'Secure sign-in']} />
          </Panel>
          <Panel tag="PulseOps · GitHub" title="Verified webhooks">
            <List items={['Push events', 'Deployment events', 'HMAC SHA-256 signatures']} />
          </Panel>
          <Panel tag="RAG · benchmark" title="1,000 queries">
            <div className="tiles"><span><i>4</i>domains</span><span><i>4</i>team members</span></div>
          </Panel>
        </div>

        <div className="chap c0">
          <span className="pill mono"><i />Full-stack developer · Nagpur</span>
          <h1>Paras Funde. <em>Builds full stack.</em></h1>
          <p>I design and build web applications from interface to infrastructure with React, TypeScript, Node.js and FastAPI, with a focus on reliable backends and applied AI.</p>
          <div className="cta"><a className="btn w" href="#projects">View projects ↗</a><a className="btn" href="#about-me">About me</a></div>
        </div>
        <div className="chap c1">
          <Num n="01" label="About me" />
          <Picture className="mini" file="photo.jpeg" alt="Paras Funde" label="Photo" />
          <h2>Engineer, builder, <em>team lead.</em></h2>
          <p>I'm a final-year Computer Science student at G H Raisoni, Nagpur. I build full-stack applications, lead a 4-member project team and own its RAG pipeline.</p>
          <div className="facts"><span><b>9.44</b>CGPA</span><span><b>100+</b>LeetCode</span><span><b>2027</b>Graduating</span></div>
          <a className="btn" href="#background">Education &amp; strengths ↓</a>
        </div>
        <div className="chap c2">
          <Num n="02" label="DevOps" />
          <h2>It watches <em>your services.</em></h2>
          <p>PulseOps runs health checks as background jobs with retries, verifies GitHub webhooks and tracks latency and errors in Grafana.</p>
        </div>
        <div className="chap c3">
          <Num n="03" label="AI retrieval" />
          <h2>Every question <em>gets its own mix.</em></h2>
          <p>My adaptive hybrid RAG framework weights keyword and dense retrieval for each query. I lead the team and own the pipeline.</p>
        </div>
        <div className="hint mono">Scroll to explore</div>
      </div>
    </div>
  );
}
