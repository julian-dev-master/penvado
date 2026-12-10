import { FormEvent, ReactNode, useEffect, useState } from 'react';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  Clock3,
  ExternalLink,
  Globe2,
  Layers3,
  Link2,
  Menu,
  Minus,
  MoveRight,
  PenLine,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';

type Page = 'home' | 'services' | 'approach' | 'contact' | 'privacy' | 'not-found';
type FormValues = {
  name: string;
  email: string;
  company: string;
  targetDate: string;
  description: string;
};
type FormErrors = Partial<Record<keyof FormValues, string>>;

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || import.meta.env.SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.SUPABASE_ANON_KEY;
const supabase: SupabaseClient | null = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

const services = [
  {
    number: '01',
    id: 'portals',
    icon: Globe2,
    title: 'Customer portals',
    summary: 'Give customers a clear, capable place to request, track, and manage the work around your product.',
    problem: 'Your team is answering the same status questions, collecting details by email, or asking customers to work around an internal tool.',
    deliverables: ['A focused customer experience', 'Role-aware workflows and notifications', 'A handoff your team can own'],
    test: 'You test the important paths with real scenarios, then sign off against an agreed acceptance checklist.',
  },
  {
    number: '02',
    id: 'integrations',
    icon: Link2,
    title: 'System integrations',
    summary: 'Connect the tools your team relies on so information moves without copy-and-paste.',
    problem: 'An update begins in one system, gets retyped into another, and can quietly fall out of sync before anyone notices.',
    deliverables: ['A mapped workflow and data contract', 'Reliable syncs with visible failures', 'Documentation for support and change'],
    test: 'You run representative updates, inspect the resulting records, and confirm what happens when a sync cannot complete.',
  },
  {
    number: '03',
    id: 'signin',
    icon: ShieldCheck,
    title: 'Enterprise sign-in',
    summary: 'Add secure, low-friction access that fits the way your customers already manage identity.',
    problem: 'A new enterprise customer needs their team to sign in through an existing identity provider, but the internal roadmap is already full.',
    deliverables: ['A sign-in flow shaped around your product', 'Clear access and account behavior', 'A launch-ready runbook for your team'],
    test: 'Your technical lead verifies login, logout, access rules, and failure states with test accounts before launch.',
  },
];

const stages = [
  {
    index: '01',
    title: 'Discovery',
    detail: 'We make the current workflow visible before deciding what to build.',
    receives: 'A shared problem statement, the first useful scope, and a plain-language plan.',
  },
  {
    index: '02',
    title: 'Build',
    detail: 'We turn the agreed workflow into small, reviewable pieces you can react to early.',
    receives: 'Working increments, regular walkthroughs, and a direct line to the engineer doing the work.',
  },
  {
    index: '03',
    title: 'Validation',
    detail: 'We test the critical paths with the people and edge cases that matter to your team.',
    receives: 'An acceptance checklist, documented decisions, and a clear view of any open tradeoffs.',
  },
  {
    index: '04',
    title: 'Handoff',
    detail: 'We leave the software understandable, operable, and ready for the next person who touches it.',
    receives: 'A launch runbook, technical notes, and a practical handoff to your point of contact.',
  },
];

const emptyForm: FormValues = {
  name: '',
  email: '',
  company: '',
  targetDate: '',
  description: '',
};

function getPage(pathname: string): Page {
  if (pathname === '/' || pathname === '') return 'home';
  if (pathname === '/services') return 'services';
  if (pathname === '/approach') return 'approach';
  if (pathname === '/contact') return 'contact';
  if (pathname === '/privacy') return 'privacy';
  return 'not-found';
}

function App() {
  const [page, setPage] = useState<Page>(() => getPage(window.location.pathname));
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handlePopState = () => setPage(getPage(window.location.pathname));
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    window.history.pushState({}, '', path);
    setPage(getPage(path));
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="site-shell">
      <Header page={page} menuOpen={menuOpen} setMenuOpen={setMenuOpen} navigate={navigate} />
      <main>
        {page === 'home' && <Home navigate={navigate} />}
        {page === 'services' && <Services navigate={navigate} />}
        {page === 'approach' && <Approach navigate={navigate} />}
        {page === 'contact' && <Contact navigate={navigate} />}
        {page === 'privacy' && <Privacy />}
        {page === 'not-found' && <NotFound navigate={navigate} />}
      </main>
      <Footer navigate={navigate} />
    </div>
  );
}

type HeaderProps = {
  page: Page;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  navigate: (path: string) => void;
};

function Header({ page, menuOpen, setMenuOpen, navigate }: HeaderProps) {
  const links = [
    { label: 'Services', path: '/services', page: 'services' as Page },
    { label: 'Approach', path: '/approach', page: 'approach' as Page },
  ];

  return (
    <header className="site-header">
      <div className="container header-inner">
        <button className="brand" onClick={() => navigate('/')} aria-label="Penvado home">
          <img src="/Penvado_P-nib_monogram.png" alt="" />
          <span>Penvado</span>
        </button>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {links.map((link) => (
            <button key={link.path} className={page === link.page ? 'active' : ''} onClick={() => navigate(link.path)}>
              {link.label}
            </button>
          ))}
          <button className={`nav-contact ${page === 'contact' ? 'active' : ''}`} onClick={() => navigate('/contact')}>
            Discuss your project <ArrowUpRight size={15} strokeWidth={2.2} />
          </button>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}

type NavigateProps = { navigate: (path: string) => void };

function Home({ navigate }: NavigateProps) {
  return (
    <>
      <section className="hero-section">
        <div className="hero-orbit orbit-one" />
        <div className="hero-orbit orbit-two" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow light-eyebrow"><span className="eyebrow-dot" /> Software for the work behind the work</div>
            <h1>Custom software for the work your team does <em>by hand.</em></h1>
            <p className="hero-lede">We build customer portals, connect business systems, and add secure sign-in to existing products. You work directly with the engineers who build and launch your software.</p>
            <div className="hero-actions">
              <button className="button button-paper" onClick={() => navigate('/contact')}>Discuss your project <ArrowUpRight size={17} /></button>
              <button className="text-link light-link" onClick={() => navigate('/services')}>Explore services <ArrowRight size={16} /></button>
            </div>
            <div className="hero-note"><span className="note-line" /> Small senior team. Clear handoff. No black box.</div>
          </div>
          <div className="hero-art" aria-label="A connected software workflow illustration">
            <div className="art-label">One workflow, fewer loose ends</div>
            <div className="art-card art-card-main">
              <div className="card-topline"><span className="status-pill"><span /> Live workflow</span><span className="tiny-muted">08:42 AM</span></div>
              <div className="art-title">Address change <span>↗</span></div>
              <div className="art-meta">Customer portal · ACME Logistics</div>
              <div className="flow-preview">
                <div className="flow-node"><span className="node-icon node-blue"><PenLine size={13} /></span><div><strong>Submitted</strong><small>Portal form</small></div></div>
                <MoveRight className="flow-arrow" size={17} />
                <div className="flow-node"><span className="node-icon node-teal"><Zap size={13} /></span><div><strong>Synced</strong><small>Billing system</small></div></div>
              </div>
              <div className="sync-bar"><span><CheckCircle2 size={14} /> 2 systems updated</span><span>View details <ChevronRight size={13} /></span></div>
            </div>
            <div className="art-card art-card-float">
              <div className="float-icon"><CircleAlert size={16} /></div>
              <div><strong>Sync needs attention</strong><small>Staff notified in 2 min</small></div>
            </div>
            <div className="art-grid-mark"><span /><span /><span /><span /><span /><span /><span /><span /><span /></div>
          </div>
        </div>
        <div className="container hero-bottom"><span>Trusted thinking for complex workflows</span><div className="hero-bottom-rule" /><span>Portals · Integrations · Sign-in</span></div>
      </section>

      <section className="intro-section section-space">
        <div className="container intro-grid">
          <div className="section-kicker">01 / What we do</div>
          <div className="intro-content">
            <h2>Make the important parts of your business feel <span>lighter.</span></h2>
            <p className="large-copy">The best software does more than remove a few clicks. It gives your team confidence that the right thing happened, even when a workflow gets busy.</p>
            <button className="text-link dark-link" onClick={() => navigate('/services')}>See how we can help <ArrowRight size={16} /></button>
          </div>
        </div>
      </section>

      <section className="services-preview section-space section-paper">
        <div className="container">
          <div className="section-heading-row"><div><div className="section-kicker">02 / Services</div><h2>Built around the bottleneck.</h2></div><span className="heading-aside">A focused engagement, from first sketch to handoff.</span></div>
          <div className="service-grid">
            {services.map((service) => <ServiceCard key={service.id} service={service} navigate={navigate} />)}
          </div>
        </div>
      </section>

      <WorkflowSection />
      <ProjectInvite navigate={navigate} />
    </>
  );
}

type Service = typeof services[number];
function ServiceCard({ service, navigate }: { service: Service; navigate: (path: string) => void }) {
  const Icon = service.icon;
  return (
    <article className="service-card">
      <div className="service-card-top"><span className="service-number">{service.number}</span><Icon size={21} strokeWidth={1.7} /></div>
      <h3>{service.title}</h3>
      <p>{service.summary}</p>
      <button className="card-link" onClick={() => navigate(`/services#${service.id}`)}>Learn more <ArrowUpRight size={16} /></button>
    </article>
  );
}

function WorkflowSection() {
  return (
    <section className="workflow-section section-space">
      <div className="container">
        <div className="section-heading-row workflow-heading"><div><div className="section-kicker">03 / A closer look</div><h2>From portal to billing,<br /><span>without the busywork.</span></h2></div><p className="heading-aside">Illustrative project<br />Fictional data, real approach.</p></div>
        <div className="workflow-board">
          <div className="workflow-column old-flow"><div className="workflow-column-head"><span>Today</span><small>Manual handoffs</small></div><div className="old-step"><span>01</span><div><strong>Customer emails an address change</strong><small>Details arrive in an unstructured thread</small></div></div><div className="old-connector"><Minus size={14} /></div><div className="old-step"><span>02</span><div><strong>Staff updates three systems</strong><small>Portal, CRM, and billing — one by one</small></div></div><div className="old-connector"><Minus size={14} /></div><div className="old-step old-step-muted"><span>03</span><div><strong>Someone checks it later</strong><small>Failures are discovered by a customer</small></div></div></div>
          <div className="workflow-center"><div className="workflow-center-icon"><ArrowRight size={23} /></div><span>Replace repetition<br />with a reliable path</span></div>
          <div className="workflow-column new-flow"><div className="workflow-column-head"><span>With Penvado</span><small>Connected workflow</small></div><div className="new-flow-main"><div className="new-step"><span className="new-step-icon"><Globe2 size={15} /></span><div><strong>Customer portal</strong><small>Address change submitted</small></div><Check size={15} /></div><div className="new-line" /><div className="new-step"><span className="new-step-icon"><Layers3 size={15} /></span><div><strong>Billing system</strong><small>Account updated automatically</small></div><Check size={15} /></div><div className="new-line" /><div className="new-step warning-step"><span className="new-step-icon"><CircleAlert size={15} /></span><div><strong>Staff visibility</strong><small>Only the exception needs attention</small></div><ArrowUpRight size={15} /></div></div></div>
        </div>
        <div className="workflow-caption"><span className="caption-mark">i</span><span>This example shows the shape of a project, not a promise about a specific client outcome.</span></div>
      </div>
    </section>
  );
}

function ProjectInvite({ navigate }: NavigateProps) {
  return <section className="invite-section"><div className="container invite-inner"><div><div className="eyebrow light-eyebrow"><span className="eyebrow-dot" /> Have a workflow in mind?</div><h2>Let’s make the next step <em>clear.</em></h2></div><button className="button button-paper" onClick={() => navigate('/contact')}>Discuss your project <ArrowUpRight size={17} /></button></div></section>;
}

function Services({ navigate }: NavigateProps) {
  return <>
    <PageIntro eyebrow="Services" title={<>Software that meets the<br /><em>real</em> workflow.</>} copy="You bring the problem as it exists today. We help shape the smallest useful system that makes it better — and leave your team with a clear way to run it." />
    <section className="detail-services section-space"><div className="container">{services.map((service) => { const Icon = service.icon; return <article className="detail-service" id={service.id} key={service.id}><div className="detail-service-index">{service.number}<span /></div><div className="detail-service-main"><div className="detail-title-row"><div><div className="service-icon-large"><Icon size={23} /></div><h2>{service.title}</h2></div><span className="detail-arrow"><ArrowUpRight size={21} /></span></div><div className="detail-columns"><div><div className="mini-label">The starting problem</div><p>{service.problem}</p></div><div><div className="mini-label">What you receive</div><ul>{service.deliverables.map((item) => <li key={item}><Check size={15} />{item}</li>)}</ul></div><div><div className="mini-label">How you test it</div><p>{service.test}</p></div></div></div></article> })}</div></section>
    <ProjectInvite navigate={navigate} />
  </>;
}

function PageIntro({ eyebrow, title, copy }: { eyebrow: string; title: ReactNode; copy: string }) {
  return <section className="page-intro"><div className="container page-intro-grid"><div className="eyebrow"><span className="eyebrow-dot" /> {eyebrow}</div><div><h1>{title}</h1><p>{copy}</p></div></div></section>;
}

function Approach({ navigate }: NavigateProps) {
  return <>
    <PageIntro eyebrow="Approach" title={<>Good work has a<br /><em>visible</em> path.</>} copy="You should never have to guess what is happening with your project, why a decision was made, or what your team receives at the end." />
    <section className="approach-section section-space"><div className="container"><div className="approach-top"><div className="section-kicker">How we work together</div><p>We keep the process close to the software. That means fewer layers, earlier feedback, and a technical point of contact who knows the decisions because they were there when they were made.</p></div><div className="stages-list">{stages.map((stage) => <article className="stage" key={stage.index}><div className="stage-index">{stage.index}</div><div className="stage-body"><h2>{stage.title}</h2><p>{stage.detail}</p></div><div className="stage-receive"><div className="mini-label">You receive</div><p>{stage.receives}</p></div><ArrowDownRight className="stage-arrow" size={19} /></article>)}</div></div></section>
    <section className="point-person-section"><div className="container point-person-grid"><div><div className="section-kicker light-kicker">Your point of contact</div><h2>One engineer who can<br /><span>see the whole picture.</span></h2></div><div><p className="point-person-copy">Your primary contact is the engineer leading the engagement. They make the technical decisions, explain the tradeoffs, and keep the handoff useful for the person who maintains the work next.</p><div className="role-list"><div><CheckCircle2 size={17} />Direct communication</div><div><CheckCircle2 size={17} />Working demos, not just updates</div><div><CheckCircle2 size={17} />A handoff your team can use</div></div></div></div></section>
    <ProjectInvite navigate={navigate} />
  </>;
}

function Contact({ navigate }: NavigateProps) {
  return <>
    <PageIntro eyebrow="Start a conversation" title={<>Tell us where the<br /><em>friction</em> is.</>} copy="A few details are enough to start. A Penvado engineer will read your note and follow up by email — usually with a couple of useful questions." />
    <section className="contact-section section-space"><div className="container contact-grid"><InquiryForm /><aside className="contact-aside"><div className="aside-note"><Sparkles size={20} /><h3>A useful first note can be simple.</h3><p>Tell us what happens today, where it gets difficult, and what a better version would help your team do.</p></div><div className="contact-facts"><div><Clock3 size={17} /><span><strong>Reply from an engineer</strong><small>Not a sales queue.</small></span></div><div><ShieldCheck size={17} /><span><strong>Your details stay private</strong><small>Read our <button onClick={() => navigate('/privacy')}>privacy notice</button>.</small></span></div></div></aside></div></section>
  </>;
}

function InquiryForm() {
  const [values, setValues] = useState<FormValues>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [submissionKey, setSubmissionKey] = useState('');
  const [lastPayload, setLastPayload] = useState('');

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const name = values.name.trim();
    const email = values.email.trim();
    const description = values.description.trim();
    if (!name) nextErrors.name = 'Please add your name.';
    else if (name.length > 100) nextErrors.name = 'Keep your name under 100 characters.';
    if (!email) nextErrors.email = 'Please add your email address.';
    else if (email.length > 254 || !/^\S+@\S+\.\S+$/.test(email)) nextErrors.email = 'Enter a valid email address.';
    if (values.company.trim().length > 150) nextErrors.company = 'Keep your company name under 150 characters.';
    if (!description) nextErrors.description = 'Please tell us a little about the project.';
    else if (description.length < 10) nextErrors.description = 'Add at least 10 characters so we have a useful starting point.';
    else if (description.length > 3000) nextErrors.description = 'Keep your project note under 3,000 characters.';
    if (values.targetDate && !/^\d{4}-\d{2}-\d{2}$/.test(values.targetDate)) nextErrors.targetDate = 'Use a valid date.';
    return nextErrors;
  };

  const updateValue = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
    if (status === 'error') setStatus('idle');
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstError = Object.keys(nextErrors)[0] as keyof FormValues;
      document.getElementById(firstError)?.focus();
      return;
    }
    if (!supabase) {
      setStatus('error');
      setStatusMessage('The inquiry service is not connected yet. Please try again shortly.');
      return;
    }
    const payload = JSON.stringify(values);
    const key = payload === lastPayload && submissionKey ? submissionKey : crypto.randomUUID();
    setSubmissionKey(key);
    setLastPayload(payload);
    setStatus('sending');
    setStatusMessage('');
    const { error } = await supabase.from('inquiries').insert({
      name: values.name.trim(),
      email: values.email.trim(),
      company: values.company.trim() || null,
      target_date: values.targetDate || null,
      description: values.description.trim(),
      idempotency_key: key,
    });
    if (error && error.code !== '23505') {
      setStatus('error');
      setStatusMessage('We could not send that just yet. Your details are still here — please try again.');
      return;
    }
    setStatus('success');
    setStatusMessage('Thanks for describing your project. A Penvado engineer will review your note and follow up by email.');
  };

  if (status === 'success') return <div className="form-success" role="status"><div className="success-icon"><Check size={24} /></div><div><div className="mini-label">Message received</div><h2>Thanks — we’ll take it from here.</h2><p>{statusMessage}</p><button className="text-link dark-link" onClick={() => { setValues(emptyForm); setStatus('idle'); setSubmissionKey(''); setLastPayload(''); }}>Send another note <ArrowRight size={16} /></button></div></div>;

  return <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
    <div className="form-header"><div className="section-kicker">Project inquiry</div><p>Required fields are marked with an asterisk.</p></div>
    <div className="field-grid"><Field id="name" label="Your name" required value={values.name} error={errors.name} onChange={(value) => updateValue('name', value)} autoComplete="name" /><Field id="email" label="Email address" required type="email" value={values.email} error={errors.email} onChange={(value) => updateValue('email', value)} autoComplete="email" /><Field id="company" label="Company" value={values.company} error={errors.company} onChange={(value) => updateValue('company', value)} autoComplete="organization" /><Field id="targetDate" label="Ideal start date" type="date" value={values.targetDate} error={errors.targetDate} onChange={(value) => updateValue('targetDate', value)} /></div>
    <div className="field-group"><label htmlFor="description">What happens today, and what would you like to change? <span aria-hidden="true">*</span></label><textarea id="description" value={values.description} onChange={(event) => updateValue('description', event.target.value)} rows={7} aria-invalid={Boolean(errors.description)} aria-describedby={errors.description ? 'description-error' : undefined} />{errors.description && <span className="field-error" id="description-error" role="alert">{errors.description}</span>}</div>
    <div className="form-footer"><p>By submitting, you agree to our privacy notice. Your note is only used to respond to your inquiry.</p><button className="button button-dark" disabled={status === 'sending'} type="submit">{status === 'sending' ? 'Sending…' : 'Send inquiry'} <ArrowUpRight size={17} /></button></div>
    {status === 'error' && <div className="form-alert" role="alert"><CircleAlert size={17} />{statusMessage}</div>}
  </form>;
}

type FieldProps = { id: keyof FormValues; label: string; required?: boolean; type?: string; value: string; error?: string; onChange: (value: string) => void; autoComplete?: string };
function Field({ id, label, required, type = 'text', value, error, onChange, autoComplete }: FieldProps) {
  return <div className="field-group"><label htmlFor={id}>{label} {required && <span aria-hidden="true">*</span>}</label><input id={id} type={type} value={value} onChange={(event) => onChange(event.target.value)} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} autoComplete={autoComplete} />{error && <span className="field-error" id={`${id}-error`} role="alert">{error}</span>}</div>;
}

function Privacy() {
  return <section className="legal-page section-space"><div className="container legal-container"><div className="eyebrow"><span className="eyebrow-dot" /> Privacy notice</div><h1>A clear note about your details.</h1><p className="legal-lede">This notice is a starting point for owner approval before launch. It explains how Penvado handles information sent through this website.</p><div className="legal-body"><h2>What we collect</h2><p>When you send a project inquiry, we collect the name, email address, company, optional target date, and project description you choose to provide.</p><h2>Why we use it</h2><p>We use those details to review your request, reply to you about the project, and decide whether a conversation could be useful. We do not use your inquiry to build an advertising profile.</p><h2>Who receives it</h2><p>Your inquiry is available to the Penvado technical lead and designated backup reviewer. The form’s delivery provider may process the information to deliver the message to the business inbox.</p><h2>How long we keep it</h2><p>We keep the inquiry in the business mailbox and any connected systems for the period approved by the business owner, then remove it according to that retention policy.</p><h2>Your questions</h2><p>For privacy questions or requests about a submitted inquiry, contact the Penvado business owner through the address provided on the final published notice.</p><p className="legal-updated">Last updated: December 10, 2026</p></div></div></section>;
}

function NotFound({ navigate }: NavigateProps) {
  return <section className="not-found section-space"><div className="container not-found-inner"><div className="not-found-mark">404</div><div><div className="eyebrow"><span className="eyebrow-dot" /> Page not found</div><h1>This page took a<br /><em>different route.</em></h1><p>That address does not lead anywhere on the Penvado site. Let’s get you back to something useful.</p><button className="button button-dark" onClick={() => navigate('/')}>Back to home <ArrowRight size={17} /></button></div></div></section>;
}

function Footer({ navigate }: NavigateProps) {
  return <footer className="site-footer"><div className="container footer-top"><div><button className="brand footer-brand" onClick={() => navigate('/')}><img src="/Penvado_P-nib_monogram.png" alt="" /><span>Penvado</span></button><p>Custom software for the work<br />your team does by hand.</p></div><div className="footer-links"><div><span className="footer-label">Explore</span><button onClick={() => navigate('/services')}>Services</button><button onClick={() => navigate('/approach')}>Approach</button><button onClick={() => navigate('/contact')}>Contact</button></div><div><span className="footer-label">Note</span><p>Built with care for teams<br />who have enough on their plate.</p></div></div></div><div className="container footer-bottom"><span>© 2026 Penvado. All rights reserved.</span><button onClick={() => navigate('/privacy')}>Privacy notice <ExternalLink size={13} /></button></div></footer>;
}

export default App;
