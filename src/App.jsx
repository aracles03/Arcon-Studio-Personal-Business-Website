import { useEffect, useState } from 'react';
import {
  ArrowDown, ArrowUpRight, Home, Mail, MessageCircle, Star, Code2,
  Menu, X, Globe, BriefcaseBusiness, GraduationCap, Layers, Check, Github,
} from 'lucide-react';
import logo from './assets/arcon-logo.webp';
import imgLumina from './assets/projects/LuminaHealth.webp';
import imgGoldUp from './assets/projects/GoldUP.webp';
import imgGesta from './assets/projects/GestaBuild.webp';
import imgReka from './assets/projects/RekaLimbah.webp';
import imgMochi from './assets/projects/Mochitopia.webp';
import imgArcon from './assets/projects/ArconStudio.webp';
import { TECH_LOGOS, WHATSAPP_PATH, INSTAGRAM_PATH } from './techLogos.js';
import { startI18n } from './i18n.js';
import { addComment, loadComments, isShared } from './commentsStore.js';

const WHATSAPP_NUMBER = '628973030408'; // Isi dengan nomor WhatsApp, contoh: 6281234567890
const EMAIL = 'official.arconstudio@gmail.com'; // Isi dengan email resmi jika sudah ada (selain 'TBA' otomatis menjadi link mailto)
const INSTAGRAM_URL = 'https://www.instagram.com/arcon.studioo/';
const LINKEDIN_URL = 'https://www.linkedin.com/company/arconstudio/';
const waLink = (message = 'Hello ArCon Studio! I would like to discuss a website project.') =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const projects = [
  { title: 'Lumina Health', category: 'University Project', text: 'A web-based platform designed to revolutionize the patient experience in accessing healthcare services.', image: imgLumina, url: '' },
  { title: 'GoldUp', category: 'Project', text: 'A digital gold investment and savings platform that makes gold investing more accessible, understandable, and engaging, particularly for younger generations.', image: imgGoldUp, url: '' },
  { title: 'GestaBuild', category: 'University Project', text: 'Short for Gesture-Based Architectural Builder, an experimental architectural workspace where the only tool you need is your own hands.', image: imgGesta, url: '' },
  { title: 'RekaLimbah', category: 'Project', text: 'An educational platform that raises awareness about household waste management and encourages more responsible, sustainable disposal practices.', image: imgReka, url: '' },
  { title: 'Mochitopia', category: 'Project', text: 'An interactive practice platform that helps students hone their skills in various subjects through a fun learning experience.', image: imgMochi, url: '' },
  { title: 'ArconStudio', category: 'Business Website', text: 'A business website offering professional portfolio website creation services, helping individuals and businesses build modern, personalized, and visually engaging online portfolios.', image: imgArcon, url: '' },
]; // Isi url dengan link live setiap project agar tombol "View live" muncul.
const services = [
  { icon: BriefcaseBusiness, title: 'Luxury Portfolio', text: 'A refined personal space to showcase your work, story, and achievements.' },
  { icon: Globe, title: 'Business Website', text: 'A professional online presence for your brand, services, or small business.' },
  { icon: GraduationCap, title: 'University Project', text: 'A clear, polished website for coursework, class assignments, and academic presentations.' },
  { icon: Layers, title: 'Other Websites', text: 'Landing pages, blogs, event pages, and custom concepts shaped around your needs.' },
];
const packages = [
  { id: 'PERSONAL', title: 'Luxury Portfolio', text: 'A polished digital home for your work, story, and achievements.', points: ['Personal profile and project showcase', 'Responsive, considered layout', 'Contact and social links'], tech: ['HTML5', 'CSS3', 'JavaScript'], featured: true, price: 'Rp 35.000', priceNote: 'fixed price' },
  { id: 'BUSINESS', title: 'Business Website', text: 'Build trust with a professional website for your brand or service.', points: ['Business information and services', 'Database included', 'Responsive design', 'Contact and social links'], tech: ['React', 'CSS3', 'JavaScript'], price: 'Rp 100.000', priceNote: 'database included' },
  { id: 'ACADEMIC', title: 'University Project', text: 'A website tailored to your assignment brief and presentation goals.', points: ['Built around assignment requirements', 'Simple, clear page structure', 'Ready for project presentation'], tech: ['HTML5', 'CSS3', 'JavaScript'], price: 'Rp 50.000', priceNote: 'starting from' },
  { id: 'CUSTOME', title: 'Other Websites', text: 'Have another idea? Let us discuss a custom solution together.', points: ['Tailored features and layout', 'Technology selected for your needs', 'Scope and timeline agreed together'], tech: ['React', 'Java', 'JavaScript'], price: 'Rp 50.000', priceNote: 'starting from' },
];
const techs = [
  { name: 'HTML5', mark: '5', cls: 'html' }, { name: 'CSS3', mark: '3', cls: 'css' },
  { name: 'JavaScript', mark: 'JS', cls: 'js' }, { name: 'React', mark: '⚛', cls: 'react' },
  { name: 'Java', mark: '♨', cls: 'java' }, { name: 'Git', mark: '◆', cls: 'git' },
];

const invertHex = hex => '#' + [1, 3, 5].map(i => (255 - parseInt(hex.slice(i, i + 2), 16)).toString(16).padStart(2, '0')).join('');

function WhatsAppIcon() {
  return <svg className="wa-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d={WHATSAPP_PATH} /></svg>;
}

function InstagramIcon() {
  return <svg className="wa-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d={INSTAGRAM_PATH} /></svg>;
}

function TechIcon({ cls }) {
  const logo = TECH_LOGOS[cls];
  return logo ? <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" style={{ '--c': logo.color, '--ci': invertHex(logo.color) }}><path d={logo.d} /></svg> : null;
}

const GLASS_SELECTOR = '.project-card,.sidebar-bottom,.card,.toolkit,.contact-item,.feedback,.price-card,.order-cta,.logo-circle,.order-step .number';

function useOrbDrift(page, loading) {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const orbs = [...document.querySelectorAll('.bg-parallax>span')];
    let raf = 0;
    const update = () => {
      raf = 0;
      const sy = Math.min(window.scrollY, window.innerHeight * 1.5);
      orbs.forEach(el => { el.style.transform = reduce.matches ? '' : `translate3d(0,${(sy * parseFloat(el.dataset.speed || 0)).toFixed(1)}px,0)`; });
    };
    const schedule = () => { if (!raf) raf = window.requestAnimationFrame(update); };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      window.removeEventListener('scroll', schedule);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [page, loading]);
}

function useReveal(page, loading) {
  useEffect(() => {
    if (loading || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return undefined;
    const sel = '.hero-copy>*,.hero-art,.section-head,.about-section>*,.card,.project-card,.tool-logo,.process>*,.price-card,.perks,.pricing-note,.contact-item,.feedback,.order-step,.order-cta,.pricing-head,.page>.eyebrow,.page-title,.page-intro';
    const els = [...document.querySelectorAll(sel)];
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      el.setAttribute('data-rv', '1');
      io.unobserve(el);
      window.setTimeout(() => { el.style.transitionDelay = ''; }, 1000);
    }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach((el, i) => { el.setAttribute('data-rv', '0'); el.style.transitionDelay = `${(i % 4) * 70}ms`; io.observe(el); });
    return () => io.disconnect();
  }, [page, loading]);
}

function useGlassSheen() {
  useEffect(() => {
    const move = event => {
      const el = event.target instanceof Element ? event.target.closest(GLASS_SELECTOR) : null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${event.clientX - r.left}px`);
      el.style.setProperty('--my', `${event.clientY - r.top}px`);
    };
    document.addEventListener('pointermove', move, { passive: true });
    return () => document.removeEventListener('pointermove', move);
  }, []);
}

function App() {
  const [page, setPage] = useState('dashboard');
  const [loading, setLoading] = useState(true);
  const [lang, setLang] = useState(() => { try { return localStorage.getItem('arcon-lang') === 'id' ? 'id' : 'en'; } catch { return 'en'; } });
  const [mobileMenu, setMobileMenu] = useState(false);
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [comments, setComments] = useState([]);
  const [commentName, setCommentName] = useState('');
  const [posting, setPosting] = useState(false);
  const [feedbackStatus, setFeedbackStatus] = useState('Your feedback helps us keep improving.');
  const [selectedPackage, setSelectedPackage] = useState('Luxury Portfolio');

  useOrbDrift(page, loading);
  useReveal(page, loading);
  useGlassSheen();

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1400);
    const fromHash = window.location.hash.slice(1);
    if (['dashboard', 'contact', 'order'].includes(fromHash)) setPage(fromHash);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    try { localStorage.setItem('arcon-lang', lang); } catch { /* ignore */ }
    return startI18n(lang);
  }, [lang]);

  useEffect(() => { loadComments().then(setComments).catch(() => {}); }, []);

  function navigate(next) {
    setPage(next);
    setMobileMenu(false);
    window.history.replaceState(null, '', `#${next}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  async function sendFeedback(event) {
    event.preventDefault();
    const message = feedback.trim();
    if (!message) { setFeedbackStatus('Please write a short comment first.'); return; }
    let last = 0;
    try { last = Number(localStorage.getItem('arcon-last-post') || 0); } catch { /* ignore */ }
    if (Date.now() - last < 15000) { setFeedbackStatus('Please wait a moment before posting again.'); return; }
    setPosting(true);
    try {
      const saved = await addComment({ name: commentName.trim() || 'Anonymous', rating, message });
      setComments(prev => [saved, ...prev]);
      setFeedback('');
      setFeedbackStatus('Thank you! Your comment is now live.');
      try { localStorage.setItem('arcon-last-post', String(Date.now())); } catch { /* ignore */ }
    } catch {
      setFeedbackStatus('Could not save your comment. Please try again.');
    } finally { setPosting(false); }
  }
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'order', label: 'Order a Project', icon: ArrowUpRight },
    { id: 'contact', label: 'Contact & Feedback', icon: Mail },
  ];

  return <div className="app shell">
    <div className="bg-parallax" aria-hidden="true">
      <span className="orb orb-a" data-speed=".35" /><span className="orb orb-b" data-speed=".2" />
      <span className="ring ring-a" data-speed=".5" />
    </div>
    <div className={`loader ${loading ? '' : 'loader-hidden'}`} aria-hidden={!loading}>
      <div className="loader-inner"><img src={logo} alt="ArCon Studio" /><span className="loader-ring" /></div>
    </div>
    <aside className="sidebar">
      <button className="brand" onClick={() => navigate('dashboard')} aria-label="ArCon Studio dashboard">
        <img src={logo} alt="" /><span><strong>ArCon Studio</strong><small>DIGITAL CRAFT</small></span>
      </button>
      <div className="nav-label">Workspace</div>
      <nav className="side-nav">{navItems.map(({ id, label, icon: Icon }) => <button key={id} className={page === id ? 'active' : ''} onClick={() => navigate(id)}><Icon size={16} strokeWidth={1.6} /><span>{label}</span></button>)}</nav>
      <div className="sidebar-bottom"><span className="status"><i /> Open for projects</span><p>Have an idea? Let’s turn it into something real.</p></div>
      <div className="sidebar-foot">© 2026 ARCON STUDIO</div>
    </aside>

    <main className="main">
      <header className="topbar"><div className="crumb">Workspace <span>/</span> <b>{navItems.find(item => item.id === page)?.label}</b></div><div className="topbar-right"><div className="lang-switch" role="group" aria-label="Language">{['en', 'id'].map(code => <button key={code} type="button" className={lang === code ? 'active' : ''} onClick={() => setLang(code)} aria-pressed={lang === code}>{code.toUpperCase()}</button>)}</div><button className="menu-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle navigation">{mobileMenu ? <X /> : <Menu />}</button></div></header>
      {mobileMenu && <nav className="mobile-menu">{navItems.map(({ id, label, icon: Icon }) => <button key={id} onClick={() => navigate(id)} className={page === id ? 'active' : ''}><Icon size={17} />{label}</button>)}</nav>}
      <div className="content">
        {page === 'dashboard' && <section className="page page-enter">
          <div className="hero"><div className="hero-copy"><div className="eyebrow">Independent digital studio</div><h1>We build Digital<br/><span>with Intention.</span></h1><p className="lead">ArCon Studio turns ideas into thoughtful digital experiences. From clean landing pages to full web applications, we combine purposeful design with reliable development made around your goals, not a template.</p><div className="actions"><button className="btn" onClick={() => navigate('order')}>Start a project <ArrowUpRight size={15} /></button><button className="btn secondary grow-btn" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>Get to know us</button></div></div>
            <div className="hero-art"><button className="logo-circle" type="button" onClick={() => { const el = document.querySelector(".logo-circle"); el?.classList.remove("logo-tap"); requestAnimationFrame(() => el?.classList.add("logo-tap")); window.setTimeout(() => el?.classList.remove("logo-tap"), 650); }} aria-label="ArCon Studio logo"><img src={logo} alt="ArCon Studio logo" /></button></div>
          </div>
          <section id="about" className="about-section"><div className="section-head"><div><div className="eyebrow">A little about us</div><h2>Ideas, thoughtfully brought to life.</h2></div><p>Design with purpose. Build with care.</p></div><p className="about-copy">ArCon Studio is an independent digital studio creating clean, useful, and memorable websites. We work closely with each client, turning early ideas into digital experiences that feel considered, work smoothly, and fit their goals.</p></section>
          <div className="section-head"><div><div className="eyebrow">What we create</div><h2>Made for your next idea.</h2></div><button className="text-link" onClick={() => navigate('order')}>Explore services <ArrowUpRight size={14} /></button></div>
          <div className="cards">{services.map(({ icon: Icon, title, text }) => <article className="card" key={title}><div className="card-icon"><Icon size={18} /></div><h3>{title}</h3><p>{text}</p></article>)}</div>
          <div className="section-head" id="work"><div><div className="eyebrow">Selected work</div><h2>Projects we’ve built.</h2></div><p>Like one? We can make yours.</p></div>
          <div className="projects">{projects.map(p => <article className="project-card" key={p.title}>
            <div className={`shot ${p.variant}`}>{p.image ? <img src={p.image} alt={`${p.title} preview`} loading="lazy" decoding="async" /> : <><div className="shot-bar"><i /><i /><i /></div><div className="shot-body" aria-hidden="true"><span className="b1" /><span className="b2" /><span className="b3" /><span className="b4" /></div></>}</div>
            <div className="project-info"><span className="plan-tag">{p.category}</span><h3>{p.title}</h3><p>{p.text}</p><div className="tech-row">{(p.tech || []).map(name => { const tech = techs.find(t => t.name === name); return <span className="tech" key={name}><b className={tech?.cls}><TechIcon cls={tech?.cls} /></b>{name}</span>; })}</div>
              <div className="project-actions">{p.url && <a className="btn secondary" href={p.url} target="_blank" rel="noreferrer">View live <ArrowUpRight size={14} /></a>}<a className="btn" href={waLink(`Hello ArCon Studio! I saw your "${p.title}" project and I'd like a website like it. Could we discuss the scope, timeline, and price?`)} target="_blank" rel="noreferrer">Order one like this <ArrowUpRight size={14} /></a></div></div>
          </article>)}</div>
          <div className="section-head"><div><div className="eyebrow">Our toolkit</div><h2>Tools behind the work.</h2></div><p>Chosen to fit each project.</p></div>
          <div className="toolkit" aria-label="Technology logos">{techs.map(t => <div className="tool-logo" key={t.name} title={t.name} aria-label={t.name}><span className={`tech-mark ${t.cls}`}><TechIcon cls={t.cls} mark={t.mark} /></span><small>{t.name}</small></div>)}</div>
          <div className="process"><article className="step"><span className="step-no">DISCOVER</span><h3>We listen first.</h3><p>We learn about your goals, audience, references, and priorities before shaping a direction.</p></article><article className="step"><span className="step-no">CREATE</span><h3>Design and build.</h3><p>We develop your website with clear communication, thoughtful details, and regular reviews.</p></article><article className="step"><span className="step-no">DELIVER</span><h3>Ready for the world.</h3><p>We review the details, test the experience, and deliver a result aligned with your needs.</p></article></div>
        </section>}

        {page === 'contact' && <section className="page page-enter"><div className="eyebrow">Say hello</div><h1 className="page-title">Good work starts<br />with a conversation.</h1><p className="page-intro">Have a question or a project in mind? Reach out through any channel below. We value clear communication and thoughtful collaboration.</p><div className="contact-grid">{EMAIL === 'TBA' ? <div className="contact-item is-tba"><span className="card-icon"><Mail /></span><span><small>Email</small><strong>TBA</strong></span></div> : <a className="contact-item" href={`mailto:${EMAIL}`}><span className="card-icon"><Mail /></span><span><small>Email</small><strong>{EMAIL}</strong></span></a>}<a className="contact-item" href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><span className="card-icon"><InstagramIcon /></span><span><small>Instagram</small><strong>@arcon.studioo</strong></span></a><a className="contact-item" href={LINKEDIN_URL} target="_blank" rel="noreferrer"><span className="card-icon">in</span><span><small>LinkedIn</small><strong>ArCon Studio</strong></span></a><a className="contact-item" href={waLink()} target="_blank" rel="noreferrer"><span className="card-icon"><WhatsAppIcon /></span><span><small>WhatsApp</small><strong>Let’s discuss your idea</strong></span></a></div>
          <div className="feedback"><div className="eyebrow">Your voice matters</div><h2>How was your experience?</h2><p>Your feedback helps us make every interaction better. Choose a star rating and leave a comment. It will stay on this page for everyone to see.</p><div className="stars" role="radiogroup" aria-label="Rate your satisfaction">{[1,2,3,4,5].map(n => <button key={n} type="button" aria-label={`${n} stars`} aria-checked={rating === n} className={n <= rating ? 'selected' : ''} onClick={() => { setRating(n); setFeedbackStatus(`You selected ${n} out of 5 stars. Thank you!`); }}><Star fill={n <= rating ? 'currentColor' : 'none'} /></button>)}</div><form className="feedback-form" onSubmit={sendFeedback}><input className="name-input" value={commentName} onChange={e => setCommentName(e.target.value)} maxLength={40} placeholder="Your name (optional)" aria-label="Your name" /><input value={feedback} onChange={e => setFeedback(e.target.value)} maxLength={500} placeholder="Tell us what went well or what we can improve…" aria-label="Comment" /><button className="btn" type="submit" disabled={posting}>{posting ? 'Posting…' : 'Post comment'} <ArrowUpRight size={14} /></button></form><div className="feedback-message" aria-live="polite">{feedbackStatus}</div>{import.meta.env.DEV && !isShared && <small className="comments-empty">Dev note: Supabase is not configured, so comments are saved in this browser only.</small>}
          <div className="comments" aria-label="Comments">{comments.length ? comments.map(c => <article className="comment" key={c.id}><div className="comment-head"><strong>{c.name}</strong>{c.rating > 0 && <span className="comment-stars star-y" aria-label={`${c.rating} out of 5 stars`}>{[1, 2, 3, 4, 5].map(n => <Star key={n} fill={n <= c.rating ? 'currentColor' : 'none'} />)}</span>}<time dateTime={c.created_at}>{new Date(c.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</time></div><p>{c.message}</p></article>) : <p className="comments-empty">No comments yet. Be the first to share your experience.</p>}</div></div>
        </section>}

        {page === 'order' && <section className="page page-enter"><div className="eyebrow">Let’s make it happen</div><h1 className="page-title">Your idea deserves<br />a thoughtful build.</h1><p className="page-intro">Every project is different. Tell us what you have in mind and we will discuss the right scope, timeline, and budget before work begins.</p><div className="section-head pricing-head"><h2>Website types & pricing</h2><p>From Rp 35.000</p></div><div className="price-grid">{packages.map(pkg => <article
            className={`price-card ${selectedPackage === pkg.title ? 'selected' : ''}`}
            key={pkg.title}
            role="button"
            tabIndex={0}
            aria-pressed={selectedPackage === pkg.title}
            onClick={() => setSelectedPackage(pkg.title)}
            onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setSelectedPackage(pkg.title); } }}
          ><span className="plan-tag">{pkg.id}</span><h3>{pkg.title}</h3><p className="desc">{pkg.text}</p><div className="price">{pkg.price} <small>{pkg.priceNote}</small></div><ul className="features">{pkg.points.map(point => <li key={point}><Check size={13} />{point}</li>)}</ul><div className="tech-row">{pkg.tech.map(name => { const tech = techs.find(t => t.name === name); return <span className="tech" key={name}><b className={tech?.cls}><TechIcon cls={tech?.cls} /></b>{name}</span>; })}</div><a className={`btn ${pkg.featured ? '' : 'secondary'}`} href={waLink(`Hello ArCon Studio! I'd like to discuss the ${pkg.title}. Could we talk about the scope, timeline, and final price?`)} target="_blank" rel="noreferrer">Discuss your idea <ArrowUpRight size={14} /></a></article>)}</div><div className="perks"><strong>Free to request on every project</strong><ul>{['Parallax scrolling', 'UI/UX style of your choice', 'Demo website', 'Database', 'Free push & deploy (Vercel App)'].map(item => <li key={item}><Check size={14} />{item}</li>)}</ul></div>
          <p className="pricing-note">Luxury Portfolio is Rp 35.000, Business Website is Rp 100.000, and University Project and other websites start from Rp 50.000. The final price also depends on design complexity, number of pages, requested features, integrations, and timeline. We will discuss your requirements directly and confirm the quote before starting. Domain and hosting costs may be separate.</p>
          <div className="section-head"><div><div className="eyebrow">Simple and transparent</div><h2>From first message to launch.</h2></div><p>Four clear steps.</p></div><div className="order-steps"><article className="order-step"><span className="number">01</span><div><h3>Message us on WhatsApp</h3><p>Share your idea, preferred website type, design references, and approximate budget.</p></div></article><article className="order-step"><span className="number">02</span><div><h3>Discuss directly with the developer</h3><p>We will discuss your goals, possible features, and suitable technologies together.</p></div></article><article className="order-step"><span className="number">03</span><div><h3>Confirm the scope and quote</h3><p>We agree on deliverables, timeline, final price, and revisions before work begins.</p></div></article><article className="order-step"><span className="number">04</span><div><h3>Build, review, and deliver</h3><p>We share progress, review your feedback, test the website, and deliver the completed project.</p></div></article></div><div className="order-cta"><div><h2>Have something in mind?</h2><p>Let’s talk through your idea in a simple, no-pressure conversation.</p></div><a className="btn" href={waLink()} target="_blank" rel="noreferrer"><WhatsAppIcon />Chat on WhatsApp <ArrowUpRight size={14} /></a></div>
        </section>}
      </div>
      <footer className="footer"><span>© 2026 <b>ARCON STUDIO</b> · Crafted with intention.</span><span>DESIGN WITH PURPOSE. BUILD WITH CARE.</span></footer>
    </main>
    <nav className="mobile-nav" aria-label="Mobile navigation">{navItems.map(({ id, label, icon: Icon }) => <button key={id} className={page === id ? 'active' : ''} onClick={() => navigate(id)}><Icon size={17} /><span>{id === 'contact' ? 'Contact' : id === 'order' ? 'Order' : 'Dashboard'}</span></button>)}</nav>
  </div>;
}

export default App;
