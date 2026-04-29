import Image from "next/image";
import "./boring-corp-site.css";

const values = [
  {
    title: "Innovation",
    icon: (
      <Image
        src="/icons/innovation-icon.svg"
        alt="Innovation"
        width={56}
        height={56}
      />
    ),
    desc: "We continuously invest in cutting-edge research and development to deliver breakthrough enterprise solutions. Our innovation pipeline ensures your organization remains ahead of the competitive curve.",
  },
  {
    title: "Synergy",
    icon: (
      <Image
        src="/icons/synergy-icon.svg"
        alt="Synergy"
        width={56}
        height={56}
      />
    ),
    desc: "By aligning cross-functional stakeholders with integrated platforms, we unlock compounding organizational efficiencies. True synergy is the cornerstone of every engagement we deliver.",
  },
  {
    title: "Excellence",
    icon: (
      <Image
        src="/icons/excellence-icon.svg"
        alt="Excellence"
        width={56}
        height={56}
      />
    ),
    desc: "Our unwavering commitment to operational excellence drives every client deliverable to exceed industry benchmarks. We hold ourselves to the highest standards of quality and performance.",
  },
  {
    title: "Disruption",
    icon: (
      <Image
        src="/icons/disruption-icon.svg"
        alt="Disruption"
        width={56}
        height={56}
      />
    ),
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
        <Image
          width={1920}
          height={600}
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
