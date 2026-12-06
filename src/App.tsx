import { useMemo, useState, type FormEvent } from 'react';
import {
  ArrowUp,
  Award,
  BrainCircuit,
  Check,
  Code2,
  Copy,
  ExternalLink,
  Github,
  Globe,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  Send,
  Trophy,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import { portfolioData, type ProjectCategory } from './data/portfolio';

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Web & Full Stack',
  'IoT & Hardware',
  'Mobile UI',
];

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

function getSkillIcon(category: string) {
  switch (category) {
    case 'Programming Languages':
      return <Code2 size={18} />;
    case 'Web Technologies':
      return <Globe size={18} />;
    case 'Machine Learning':
      return <BrainCircuit size={18} />;
    case 'Tools & Platforms':
      return <Wrench size={18} />;
    default:
      return <Users size={18} />;
  }
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderSubject, setSenderSubject] = useState('');
  const [senderMessage, setSenderMessage] = useState('');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') {
      return portfolioData.projects;
    }
    return portfolioData.projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Ignore clipboard failures in restricted browser contexts
    }
  };

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = senderSubject.trim() || `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`;
    const bodyLines = [
      senderName.trim() ? `From: ${senderName.trim()}` : '',
      '',
      senderMessage.trim(),
    ]
      .filter(Boolean)
      .join('\n');

    const mailtoHref = `mailto:${portfolioData.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(bodyLines)}`;
    window.location.href = mailtoHref;
  };

  return (
    <div id="top">
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand">
            <span className="brand-mark">SK</span>
            <span>{portfolioData.shortName}</span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="mobile-drawer" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section id="about" className="hero-section">
          <div className="container hero-grid">
            <div>
              <div className="hero-badge">
                <GraduationCap size={16} />
                <span>AI &amp; Machine Learning · Vishnu Institute of Technology</span>
              </div>

              <h1 className="hero-title">{portfolioData.name}</h1>
              <p className="hero-role">{portfolioData.tagline}</p>
              <p className="hero-summary">{portfolioData.summary}</p>

              <div className="hero-actions">
                <a href="#contact" className="btn btn-primary">
                  <Mail size={17} />
                  <span>Contact Me</span>
                </a>
                <a href="#projects" className="btn btn-outline">
                  <span>View Projects</span>
                </a>
                {portfolioData.linkedinUrl && (
                  <a
                    href={portfolioData.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline"
                  >
                    <Linkedin size={17} />
                    <span>LinkedIn</span>
                  </a>
                )}
                {portfolioData.githubUrl && (
                  <a
                    href={portfolioData.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline"
                  >
                    <Github size={17} />
                    <span>GitHub</span>
                  </a>
                )}
              </div>

              <div className="hero-meta">
                <span className="hero-meta-item">
                  <Mail size={16} />
                  <a href={`mailto:${portfolioData.email}`}>{portfolioData.email}</a>
                </span>
                <span className="hero-meta-item">
                  <Phone size={16} />
                  <a href={`tel:${portfolioData.phone.replace(/[^+\d]/g, '')}`}>
                    {portfolioData.phone}
                  </a>
                </span>
                <span className="hero-meta-item">
                  <MapPin size={16} />
                  <span>{portfolioData.location}</span>
                </span>
              </div>
            </div>

            <aside className="portrait-card" aria-label="Profile portrait and academic highlights">
              <div className="portrait-frame">
                <img
                  src={portfolioData.portraitPath}
                  alt="Meda Venkata Sai Sravan Kumar"
                  className="portrait-img"
                />
              </div>

              <div className="stats-grid">
                {portfolioData.quickStats.map((stat) => (
                  <div key={stat.label} className="stat-box">
                    <div className="stat-value">{stat.value}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <section id="experience" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">Experience &amp; Leadership</span>
              <h2 className="section-title">Industry Training &amp; Departmental Roles</h2>
              <p className="section-subtitle">
                Hands-on full-stack training alongside consecutive years coordinating departmental
                research events at Vishnu Institute of Technology.
              </p>
            </div>

            <div className="timeline-list">
              {portfolioData.experience.map((item) => (
                <article
                  key={`${item.role}-${item.period}`}
                  className="card"
                >
                  <div className="exp-card-top">
                    <div>
                      <h3 className="exp-role">{item.role}</h3>
                      <p className="exp-org">{item.organization}</p>
                    </div>
                    <div className="exp-meta">
                      <span className="pill">{item.period}</span>
                      <span className="location-text">{item.location}</span>
                    </div>
                  </div>
                  <ul className="bullet-list">
                    {item.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="container">
            <div className="projects-toolbar">
              <div className="section-header">
                <span className="section-eyebrow">Projects</span>
                <h2 className="section-title">Featured Engineering Work</h2>
                <p className="section-subtitle">
                  Full-stack web platforms, ESP-32 IoT monitoring systems, real-time bots, and
                  cross-platform mobile interfaces.
                </p>
              </div>

              <div className="filter-group" role="tablist" aria-label="Filter projects by category">
                {PROJECT_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === category}
                    className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="projects-grid">
              {filteredProjects.map((project) => (
                <article key={project.title} className="card project-card">
                  <div>
                    <div className="project-top">
                      <span className="pill pill-neutral">{project.category}</span>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                        {project.badge && <span className="pill">{project.badge}</span>}
                        <span className="pill pill-neutral">{project.year}</span>
                      </div>
                    </div>

                    <h3 className="project-title">{project.title}</h3>

                    <ul className="bullet-list">
                      {project.highlights.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="stack-list">
                      {project.stack.map((tech) => (
                        <span key={tech} className="stack-tag">
                          {tech}
                        </span>
                      ))}
                    </div>

                    {project.linkUrl && (
                      <div style={{ marginTop: '12px' }}>
                        <a
                          href={project.linkUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-outline"
                          style={{ padding: '7px 12px', fontSize: '0.84rem' }}
                        >
                          <span>{project.linkLabel || 'View Project'}</span>
                          <ExternalLink size={14} />
                        </a>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">Technical Skills</span>
              <h2 className="section-title">Languages, Frameworks &amp; Tools</h2>
              <p className="section-subtitle">
                Core foundations across programming, web development, machine learning libraries,
                embedded IoT hardware, and team collaboration.
              </p>
            </div>

            <div className="skills-grid">
              {portfolioData.skills.map((group) => (
                <article key={group.category} className="card">
                  <div className="skill-card-head">
                    <span className="skill-icon">{getSkillIcon(group.category)}</span>
                    <h3 className="skill-title">{group.category}</h3>
                  </div>
                  <div className="chip-wrap">
                    {group.items.map((skill) => (
                      <span key={skill} className="skill-chip">
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="section">
          <div className="container two-col-grid">
            <div>
              <div className="section-header">
                <span className="section-eyebrow">Education</span>
                <h2 className="section-title">Academic Background</h2>
              </div>

              <div className="stack-col">
                {portfolioData.education.map((edu) => (
                  <article key={edu.institution} className="card">
                    <div className="exp-card-top">
                      <div>
                        <h3 className="exp-role">{edu.institution}</h3>
                        <p className="exp-org">{edu.degree}</p>
                      </div>
                      <div className="exp-meta">
                        <span className="pill">{edu.period}</span>
                        <span className="location-text">{edu.location}</span>
                      </div>
                    </div>
                    <span className="edu-score">{edu.score}</span>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <div className="section-header">
                <span className="section-eyebrow">Recognition</span>
                <h2 className="section-title">Achievements &amp; Certifications</h2>
              </div>

              <div className="stack-col">
                {portfolioData.achievements.map((item, index) => (
                  <article key={item.title} className="card">
                    <div className="achievement-head">
                      <span className="achievement-icon">
                        {index === 0 ? <Trophy size={18} /> : <Award size={18} />}
                      </span>
                      <div style={{ flex: 1 }}>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'flex-start',
                            gap: '8px',
                            flexWrap: 'wrap',
                          }}
                        >
                          <h3 className="skill-title">{item.title}</h3>
                          {item.year && <span className="pill pill-neutral">{item.year}</span>}
                        </div>
                        <p className="achievement-subtitle">{item.subtitle}</p>
                      </div>
                    </div>
                    <p className="achievement-desc">{item.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">Get In Touch</span>
              <h2 className="section-title">Contact &amp; Collaboration</h2>
              <p className="section-subtitle">
                Open to internships, full-stack and AI/ML projects, and technical collaborations.
              </p>
            </div>

            <div className="contact-grid">
              <div className="contact-list">
                <div className="contact-item">
                  <div className="contact-item-left">
                    <span className="contact-icon">
                      <Mail size={18} />
                    </span>
                    <div>
                      <div className="contact-label">Email</div>
                      <a href={`mailto:${portfolioData.email}`} className="contact-value">
                        {portfolioData.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    className={`copy-btn ${copiedField === 'email' ? 'copied' : ''}`}
                    onClick={() => handleCopy(portfolioData.email, 'email')}
                  >
                    {copiedField === 'email' ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copiedField === 'email' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="contact-item">
                  <div className="contact-item-left">
                    <span className="contact-icon">
                      <Phone size={18} />
                    </span>
                    <div>
                      <div className="contact-label">Phone</div>
                      <a
                        href={`tel:${portfolioData.phone.replace(/[^+\d]/g, '')}`}
                        className="contact-value"
                      >
                        {portfolioData.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    className={`copy-btn ${copiedField === 'phone' ? 'copied' : ''}`}
                    onClick={() => handleCopy(portfolioData.phone, 'phone')}
                  >
                    {copiedField === 'phone' ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copiedField === 'phone' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="contact-item">
                  <div className="contact-item-left">
                    <span className="contact-icon">
                      <MapPin size={18} />
                    </span>
                    <div>
                      <div className="contact-label">Location</div>
                      <div className="contact-value">{portfolioData.location}</div>
                    </div>
                  </div>
                </div>
              </div>

              <form className="card contact-form" onSubmit={handleContactSubmit}>
                <div className="form-field">
                  <label htmlFor="visitor-name">Your Name</label>
                  <input
                    id="visitor-name"
                    type="text"
                    placeholder="Enter your name"
                    value={senderName}
                    onChange={(event) => setSenderName(event.target.value)}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="visitor-subject">Subject</label>
                  <input
                    id="visitor-subject"
                    type="text"
                    placeholder="Internship / Project Collaboration"
                    value={senderSubject}
                    onChange={(event) => setSenderSubject(event.target.value)}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="visitor-message">Message</label>
                  <textarea
                    id="visitor-message"
                    rows={4}
                    placeholder="Write your message..."
                    value={senderMessage}
                    onChange={(event) => setSenderMessage(event.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary">
                  <Send size={16} />
                  <span>Send via Email Client</span>
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>
            &copy; {new Date().getFullYear()} {portfolioData.name}. Built with React &amp; Vite.
          </span>
          <a href="#top" className="footer-top-link">
            <span>Back to top</span>
            <ArrowUp size={15} />
          </a>
        </div>
      </footer>
    </div>
  );
}
