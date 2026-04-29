import "./boring-corp-site.css";

const InnovationIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 18h6M10 22h4M12 2a7 7 0 0 1 7 7c0 2.8-1.6 5.1-3.5 6.5H8.5C6.6 14.1 5 11.8 5 9a7 7 0 0 1 7-7z" />
  </svg>
);

const SynergyIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="2.5" />
    <circle cx="4.5" cy="5.5" r="2" />
    <circle cx="19.5" cy="5.5" r="2" />
    <circle cx="4.5" cy="18.5" r="2" />
    <circle cx="19.5" cy="18.5" r="2" />
    <line x1="6.4" y1="6.8" x2="10.4" y2="10.6" />
    <line x1="17.6" y1="6.8" x2="13.6" y2="10.6" />
    <line x1="6.4" y1="17.2" x2="10.4" y2="13.4" />
    <line x1="17.6" y1="17.2" x2="13.6" y2="13.4" />
  </svg>
);

const ExcellenceIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const DisruptionIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const values = [
  {
    title: "Innovation",
    icon: <InnovationIcon />,
    desc: "We continuously invest in cutting-edge research and development to deliver breakthrough enterprise solutions. Our innovation pipeline ensures your organization remains ahead of the competitive curve.",
  },
  {
    title: "Synergy",
    icon: <SynergyIcon />,
    desc: "By aligning cross-functional stakeholders with integrated platforms, we unlock compounding organizational efficiencies. True synergy is the cornerstone of every engagement we deliver.",
  },
  {
    title: "Excellence",
    icon: <ExcellenceIcon />,
    desc: "Our unwavering commitment to operational excellence drives every client deliverable to exceed industry benchmarks. We hold ourselves to the highest standards of quality and performance.",
  },
  {
    title: "Disruption",
    icon: <DisruptionIcon />,
    desc: "We challenge legacy paradigms with bold, transformative strategies that reshape entire market verticals. Disruption is not a risk we manage — it is a capability we deliver.",
  },
];

const trustedCompanies = [
  "GlobalTech Inc.",
  "Nexus Dynamics",
  "Apex Solutions",
  "CoreBridge Corp.",
  "Vertex Enterprises",
  "Pinnacle Systems",
];

const leaders = [
  {
    name: "Richard Holloway",
    title: "Chief Synergy Officer",
    bio: "Richard brings over 22 years of enterprise transformation experience, having led paradigm-shifting initiatives across six continents.",
  },
  {
    name: "Sandra Pemberton",
    title: "Chief Innovation Officer",
    bio: "Sandra is a recognized thought leader in digital acceleration, empowering Fortune 500 organizations to unlock their full potential.",
  },
  {
    name: "Douglas Fairfield",
    title: "Chief Enterprise Solutions Architect",
    bio: "Douglas has pioneered scalable synergy frameworks adopted by over 400 global enterprises, driving measurable ROI at every stage.",
  },
];

const BoringCorpSite = () => {
  return (
    <div className="bcs-root">
      <nav className="bcs-navbar">
        <div className="bcs-navbar-inner">
          <span className="bcs-logo-text">Boring Corp™</span>
          <ul className="bcs-nav-links">
            <li>
              <a href="#">Solutions</a>
            </li>
            <li>
              <a href="#">About</a>
            </li>
            <li>
              <a href="#">Enterprise</a>
            </li>
            <li>
              <a href="#">Contact</a>
            </li>
          </ul>
          <button className="bcs-cta-btn">Get a Demo</button>
        </div>
      </nav>

      <section className="bcs-hero">
        <img
          className="bcs-hero-img"
          src="/business_web_banner_04.jpg"
          alt="Enterprise digital transformation"
        />
        <div className="bcs-hero-overlay" />
        <div className="bcs-hero-content">
          <h1 className="bcs-hero-headline">
            Accelerating Your Digital Transformation Journey
          </h1>
          <p className="bcs-hero-subheadline">
            Empowering enterprises to leverage best-in-class synergy solutions
            for sustainable, scalable, and future-proof business outcomes.
          </p>
          <div className="bcs-hero-buttons">
            <button className="bcs-btn-primary">Get Started Today</button>
            <button className="bcs-btn-secondary">Learn More</button>
          </div>
        </div>
      </section>

      <section className="bcs-values">
        <div className="bcs-section-inner">
          <h2 className="bcs-section-title">Our Core Values</h2>
          <p className="bcs-section-subtitle">
            The foundational principles that drive our enterprise-grade
            solutions forward.
          </p>
          <div className="bcs-values-grid">
            {values.map((v) => (
              <div key={v.title} className="bcs-value-card">
                <div className="bcs-value-icon">{v.icon}</div>
                <h3 className="bcs-value-title">{v.title}</h3>
                <p className="bcs-value-desc">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bcs-trusted">
        <div className="bcs-section-inner">
          <p className="bcs-trusted-title">Trusted By Industry Leaders</p>
          <div className="bcs-trusted-logos">
            {trustedCompanies.map((c) => (
              <span key={c} className="bcs-trusted-logo">
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="bcs-leadership">
        <div className="bcs-section-inner">
          <h2 className="bcs-section-title">Our Leadership Team</h2>
          <p className="bcs-section-subtitle">
            Visionary executives driving next-generation enterprise value
            creation.
          </p>
          <div className="bcs-leadership-grid">
            {leaders.map((l) => (
              <div key={l.name} className="bcs-leader-card">
                <div className="bcs-leader-avatar" />
                <h3 className="bcs-leader-name">{l.name}</h3>
                <p className="bcs-leader-title">{l.title}</p>
                <p className="bcs-leader-bio">{l.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bcs-footer">
        <div className="bcs-footer-inner">
          <p>© {new Date().getFullYear()} Boring Corp™. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default BoringCorpSite;
