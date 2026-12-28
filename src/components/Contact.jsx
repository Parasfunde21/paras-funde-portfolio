import { useState } from 'react';
import { profile } from '../data/content.js';
import { SectionHead, Card } from './ui.jsx';
import { Mail, Phone, LinkedIn, Code } from './icons.jsx';

function Reach({ Icon, label, text, href, note, copy }) {
  const [status, setStatus] = useState('Copy');
  const onCopy = async () => {
    try { await navigator.clipboard.writeText(copy); setStatus('Copied'); }
    catch { setStatus('Select the text above'); }
    setTimeout(() => setStatus('Copy'), 1800);
  };
  const external = href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <Card>
      <span className="ico"><Icon /></span>
      <h3>{label}</h3>
      <a className="val" href={href} {...external}>{text}</a>
      <p>{note}</p>
      {copy ? <button type="button" onClick={onCopy}>{status}</button> : <a className="open" href={href} {...external}>Open ↗</a>}
    </Card>
  );
}

export default function Contact() {
  return (
    <section className="block pad" id="contact">
      <SectionHead n="10" label="Contact" title="Let’s build" muted="something together.">
        Hiring for a software or full-stack role, or want to discuss a project? Reach me through any of these.
      </SectionHead>
      <div className="reach">
        <Reach Icon={Mail} label="Email" text={profile.email} href={`mailto:${profile.email}`} note="Best for roles and interview invites" copy={profile.email} />
        <Reach Icon={Phone} label="Phone" text={profile.phone} href={`tel:${profile.phoneRaw}`} note="Calls and messages" copy={profile.phoneRaw} />
        <Reach Icon={LinkedIn} label="LinkedIn" text="in/parasfunde" href={profile.linkedin} note="Connect professionally" />
        <Reach Icon={Code} label="GitHub" text="Parasfunde21" href={profile.github} note="See my code" />
      </div>
    </section>
  );
}
