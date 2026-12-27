
import { useState } from "react";
import {
  Sprout,
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
  Leaf,
  Droplets,
  CloudSun,
  ScanSearch,
  BrainCircuit,
  Mic2,
  Recycle,
  ShieldCheck,
  TrendingUp,
  ChevronDown,
} from "lucide-react";

import "../../App.css";

// ==========================================
// NELVIORA AI - SIX CORE FEATURES
// ==========================================

const features = [
  {
    icon: ScanSearch,
    number: "01",
    title: "Soil Intelligence",
    description:
      "Upload a soil health report and let AI extract important soil parameters to understand what your land needs.",
    color: "green",
  },
  {
    icon: BrainCircuit,
    number: "02",
    title: "Smart Crop Decisions",
    description:
      "Discover suitable crops using soil health, crop history, seasonal conditions, water availability and budget.",
    color: "blue",
  },
  {
    icon: CloudSun,
    number: "03",
    title: "Weather & Risk Insights",
    description:
      "Understand weather conditions and possible crop risks before they become serious problems.",
    color: "orange",
  },
  {
    icon: Leaf,
    number: "04",
    title: "Crop Health Monitoring",
    description:
      "Track crop growth, record observations and examine possible disease symptoms using crop images.",
    color: "purple",
  },
  {
    icon: Recycle,
    number: "05",
    title: "Organic Resource Reuse",
    description:
      "Explore ways to reuse agricultural residues and organic resources through suitable decomposition plans.",
    color: "yellow",
  },
  {
    icon: Mic2,
    number: "06",
    title: "Multilingual Voice Assistant",
    description:
      "Interact with agricultural AI guidance through voice in multiple languages, including English, Telugu, Hindi and Urdu.",
    color: "pink",
  },
];

// ==========================================
// HOW NELVIORA AI WORKS
// ==========================================

const steps = [
  {
    number: "01",
    title: "Understand your soil",
    description:
      "Upload your soil report. AI extracts and organizes the available soil information.",
  },
  {
    number: "02",
    title: "Discover suitable crops",
    description:
      "Combine soil, crop history, season, water availability and budget.",
  },
  {
    number: "03",
    title: "Monitor your crop",
    description:
      "Record crop growth, irrigation, nutrients, photos and field observations.",
  },
  {
    number: "04",
    title: "Learn every season",
    description:
      "Compare past crop cycles and harvest outcomes to support better future decisions.",
  },
];

// ==========================================
// HOME PAGE COMPONENT
// ==========================================

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">

      {/* NAVIGATION BAR */}

      <header className="navbar">

        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">
            <Sprout size={25} strokeWidth={2.3} />
          </span>

          <span className="brand-name">
            NELVIORA<span>AI</span>
            <small>INTELLIGENCE FOR EVERY FARM</small>
          </span>
        </a>

        <button
          className="mobile-menu-button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#features" onClick={closeMenu}>Solutions</a>
          <a href="#how-it-works" onClick={closeMenu}>
            How it works
          </a>

          <a
            className="nav-cta"
            href="#get-started"
            onClick={closeMenu}
          >
            Explore NELVIORA <ArrowUpRight size={16} />
          </a>
        </nav>

      </header>

      <main>

        {/* ==================================
            HERO SECTION
        ================================== */}

        <section className="hero" id="home">

          <div className="hero-background" />
          <div className="hero-overlay" />

          <div className="hero-content">

            <div className="eyebrow hero-eyebrow">
              <span className="live-dot" />
              A NEW WAY TO THINK ABOUT FARMING
            </div>

            <h1>
              Every season
              <br />
              <span>learns.</span> Every farm
              <br />
              <em>improves.</em>
            </h1>

            <p className="hero-description">
              Bringing soil intelligence, crop insights and AI-powered
              agricultural guidance together — helping farmers make
              informed decisions, one season at a time.
            </p>

            <div className="hero-actions">

              <a href="#features" className="button-primary">
                Discover our solutions
                <ArrowUpRight size={18} />
              </a>

              <a href="#how-it-works" className="button-ghost">
                Explore how it works
                <ArrowRight size={17} />
              </a>

            </div>

            <div className="hero-trust">
              <span>
                <ShieldCheck size={17} />
                Farmer-focused intelligence
              </span>

              <span>
                <Leaf size={17} />
                Sustainable agriculture
              </span>
            </div>

          </div>

          <div className="hero-note">

            <span className="note-icon">
              <Sprout size={19} />
            </span>

            <div>
              <strong>Farming with foresight</strong>
              <small>
                Better decisions start with better information.
              </small>
            </div>

          </div>

          <div className="hero-scroll">
            <span />
            SCROLL TO EXPLORE
          </div>

        </section>

        {/* ==================================
            ABOUT SECTION
        ================================== */}

        <section
          className="intro-section section-padding"
          id="about"
        >

          <div className="section-label">
            <span />
            BEYOND TRADITIONAL FARMING
          </div>

          <div className="intro-grid">

            <h2>
              Your farm has a story.
              <span> Let's make every season count.</span>
            </h2>

            <div className="intro-copy">

              <p>
                Every field carries valuable information — from its soil
                condition and previous crops to the challenges it faces
                through each growing season.
              </p>

              <p>
                NELVIORA AI brings this information together to help farmers
                understand their land, plan responsibly and learn from
                previous seasons.
              </p>

              <a href="#how-it-works" className="text-link">
                See how NELVIORA works
                <ArrowUpRight size={17} />
              </a>

            </div>

          </div>

          <div className="stats-strip">

            <div className="stat-item">
              <span className="stat-icon">
                <Droplets />
              </span>
              <div>
                <strong>Water-aware</strong>
                <small>Planning</small>
              </div>
            </div>

            <div className="stat-item">
              <span className="stat-icon">
                <Leaf />
              </span>
              <div>
                <strong>Soil-first</strong>
                <small>Decisions</small>
              </div>
            </div>

            <div className="stat-item">
              <span className="stat-icon">
                <TrendingUp />
              </span>
              <div>
                <strong>Season-by-season</strong>
                <small>Learning</small>
              </div>
            </div>

            <div className="stat-item">
              <span className="stat-icon">
                <Mic2 />
              </span>
              <div>
                <strong>Farmer-friendly</strong>
                <small>Interaction</small>
              </div>
            </div>

          </div>

        </section>

        {/* ==================================
            SIX CORE FEATURES
        ================================== */}

        <section
          className="features-section section-padding"
          id="features"
        >

          <div className="section-heading">

            <div>

              <div className="section-label">
                <span />
                WHAT NELVIORA BRINGS
              </div>

              <h2>
                One platform.
                <br />
                <span>Connected farm intelligence.</span>
              </h2>

            </div>

            <p>
              From understanding your soil to learning from harvest,
              explore an integrated approach to agricultural
              decision-making.
            </p>

          </div>

          <div className="feature-grid">

            {features.map((feature) => {

              const Icon = feature.icon;

              return (
                <article
                  className="feature-card"
                  key={feature.number}
                >

                  <div className={`feature-icon ${feature.color}`}>
                    <Icon size={25} />
                  </div>

                  <span className="feature-number">
                    {feature.number}
                  </span>

                  <h3>{feature.title}</h3>

                  <p>{feature.description}</p>

                  <a
                    href="#how-it-works"
                    aria-label={`Learn about ${feature.title}`}
                  >
                    <ArrowUpRight size={19} />
                  </a>

                </article>
              );

            })}

          </div>

        </section>

        {/* ==================================
            OUR BELIEF SECTION
        ================================== */}

        <section className="quote-section">

          <div className="quote-image" />

          <div className="quote-content">

            <div className="section-label light-label">
              <span />
              OUR BELIEF
            </div>

            <h2>
              Agriculture deserves
              <em> intelligence that grows.</em>
            </h2>

            <p>
              Technology should not make farming more complicated.
              It should make valuable knowledge easier to understand,
              access and act upon.
            </p>

            <div className="quote-signature">

              <Sprout size={23} />

              <span>
                NELVIORA AI
                <small>Every season learns.</small>
              </span>

            </div>

          </div>

        </section>

        {/* ==================================
            HOW IT WORKS SECTION
        ================================== */}

        <section
          className="process-section section-padding"
          id="how-it-works"
        >

          <div className="section-label">
            <span />
            THE NELVIORA JOURNEY
          </div>

          <div className="section-heading process-heading">

            <h2>
              From soil report
              <br />
              <span>to smarter seasons.</span>
            </h2>

            <p>
              A connected journey where every field record can contribute
              to better-informed decisions in the next crop cycle.
            </p>

          </div>

          <div className="process-grid">

            {steps.map((step, index) => (

              <article
                className="process-card"
                key={step.number}
              >

                <div className="process-top">

                  <span>{step.number}</span>

                  {index !== steps.length - 1 && (
                    <ArrowRight size={19} />
                  )}

                </div>

                <h3>{step.title}</h3>

                <p>{step.description}</p>

              </article>

            ))}

          </div>

        </section>

        {/* ==================================
            CALL TO ACTION SECTION
        ================================== */}

        <section className="cta-section" id="get-started">

          <div className="cta-decoration decoration-one" />
          <div className="cta-decoration decoration-two" />

          <div className="cta-content">

            <span className="cta-kicker">
              THE FUTURE OF FARMING IS CONNECTED
            </span>

            <h2>
              Let's grow a
              <br />
              <em>smarter tomorrow.</em>
            </h2>

            <p>
              Understand your land. Make informed decisions.
              Build knowledge that lasts beyond one harvest.
            </p>

            <a href="#home" className="button-light">
              Back to the beginning
              <ArrowUpRight size={18} />
            </a>

          </div>

          <Sprout className="cta-plant" strokeWidth={0.8} />

        </section>

      </main>

      {/* ==================================
          FOOTER
      ================================== */}

      <footer className="footer">

        <a className="brand footer-brand" href="#home">

          <span className="brand-mark">
            <Sprout size={24} />
          </span>

          <span className="brand-name">
            NELVIORA<span>AI</span>
            <small>INTELLIGENCE FOR EVERY FARM</small>
          </span>

        </a>

        <p>Every Season Learns. Every Farm Improves.</p>

        <div className="footer-bottom">

          <span>
            © 2026 NELVIORA AI. All rights reserved.
          </span>

          <a href="#home">
            Back to top
            <ChevronDown size={15} />
          </a>

        </div>

      </footer>

    </div>
  );
}

export default Home;
