
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Sprout,
  LayoutDashboard,
  FlaskConical,
  Wheat,
  CloudSun,
  Leaf,
  ScanSearch,
  Mic,
  Bell,
  Search,
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
  Droplets,
  MapPin,
  CalendarDays,
  TrendingUp,
  Sun,
  CloudRain,
  Wind,
  ChevronDown,
  CircleHelp,
  Settings,
  LogOut,
  Activity,
  Clock3,
} from "lucide-react";

import "../../App.css";

const features = [
  {
    number: "01",
    title: "Soil Intelligence",
    description:
      "Understand your soil health through reports, nutrient analysis and intelligent insights.",
    icon: FlaskConical,
    color: "soil",
    status: "Explore soil",
    path: "/farmer/soil",
  },
  {
    number: "02",
    title: "Smart Crop Decisions",
    description:
      "Discover suitable crops based on soil, season, water availability and your budget.",
    icon: Wheat,
    color: "crop",
    status: "Find suitable crops",
    path: "/farmer/crops",
  },
  {
    number: "03",
    title: "Weather & Risk Insights",
    description:
      "Understand changing weather patterns and prepare for possible agricultural risks.",
    icon: CloudSun,
    color: "weather",
    status: "View weather",
    path: "/farmer/weather",
  },
  {
    number: "04",
    title: "Crop Health Monitoring",
    description:
      "Monitor crop growth, record observations and examine possible disease symptoms.",
    icon: ScanSearch,
    color: "health",
    status: "Monitor crops",
    path: "/farmer/health",
  },
  {
    number: "05",
    title: "Organic Resource Reuse",
    description:
      "Discover ways to turn agricultural residues into useful organic soil resources.",
    icon: Leaf,
    color: "organic",
    status: "Explore resources",
    path: "/farmer/organic",
  },
  {
    number: "06",
    title: "Multilingual Voice Assistant",
    description:
      "Interact with farming intelligence through voice in your preferred language.",
    icon: Mic,
    color: "voice",
    status: "Talk to assistant",
    path: "/farmer/assistant",
  },
];

const activities = [
  {
    icon: FlaskConical,
    title: "Soil intelligence",
    description: "Your next soil report can be uploaded here.",
    time: "Getting started",
    color: "activity-soil",
  },
  {
    icon: Wheat,
    title: "Crop planning",
    description: "Explore suitable crops for your next season.",
    time: "Ready to explore",
    color: "activity-crop",
  },
  {
    icon: CloudSun,
    title: "Weather insights",
    description: "Connect your farm location for weather insights.",
    time: "Location required",
    color: "activity-weather",
  },
];

function FarmerDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("Dashboard");

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/farmer/dashboard" },
    { name: "Soil Intelligence", icon: FlaskConical, path: "/farmer/soil" },
    { name: "Crop Decisions", icon: Wheat, path: "/farmer/crops" },
    { name: "Weather & Risk", icon: CloudSun, path: "/farmer/weather" },
    { name: "Crop Health", icon: ScanSearch, path: "/farmer/health" },
    { name: "Organic Resources", icon: Leaf, path: "/farmer/organic" },
    { name: "Voice Assistant", icon: Mic, path: "/farmer/assistant" },
  ];

  return (
    <div className="farmer-dashboard">
      {sidebarOpen && (
        <div
          className="farmer-sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`farmer-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <Link to="/" className="farmer-logo">
          <span className="farmer-logo-icon">
            <Sprout size={25} />
          </span>
          <span>
            NELVIORA<span className="logo-ai">AI</span>
            <small>INTELLIGENCE FOR EVERY FARM</small>
          </span>
        </Link>

        <div className="sidebar-section-label">WORKSPACE</div>

        <nav className="farmer-navigation">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                to={item.path}
                key={item.name}
                className={`farmer-nav-link ${
                  activeNav === item.name ? "active" : ""
                }`}
                onClick={() => {
                  setActiveNav(item.name);
                  setSidebarOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
                {activeNav === item.name && (
                  <span className="nav-active-dot" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help-card">
            <div className="help-icon">
              <CircleHelp size={20} />
            </div>
            <h4>Need a little help?</h4>
            <p>Learn how NELVIORA AI supports your farming journey.</p>
            <Link to="/#how-it-works">
              Explore guide <ArrowUpRight size={14} />
            </Link>
          </div>

          <Link to="/" className="sidebar-bottom-link">
            <LogOut size={18} />
            <span>Back to website</span>
          </Link>
        </div>
      </aside>

      <main className="farmer-main">
        <header className="farmer-topbar">
          <div className="topbar-left">
            <button
              className="sidebar-toggle"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle navigation"
            >
              {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            <div className="breadcrumb">
              Workspace <span>/</span> <strong>Dashboard</strong>
            </div>
          </div>

          <div className="topbar-right">
            <div className="dashboard-search">
              <Search size={17} />
              <input placeholder="Search your workspace..." />
              <span>⌘ K</span>
            </div>

            <button
              className="notification-button"
              aria-label="Notifications"
              title="Notifications"
            >
              <Bell size={20} />
              <span />
            </button>

            <div className="topbar-profile">
              <div className="profile-avatar">F</div>
              <div className="profile-details">
                <strong>Farmer</strong>
                <small>Farm account</small>
              </div>
              <ChevronDown size={16} />
            </div>
          </div>
        </header>

        <div className="farmer-content">
          <section className="dashboard-welcome">
            <div>
              <div className="welcome-eyebrow">
                <span className="welcome-dot" />
                YOUR FARM WORKSPACE
              </div>

              <h1>
                Welcome to your
                <br />
                <span>farming journey.</span>
              </h1>

              <p>
                Every field has a story. Let's use intelligent insights
                to make your next growing season better.
              </p>

              <div className="welcome-actions">
                <Link to="/farmer/soil" className="welcome-primary-button">
                  <FlaskConical size={18} />
                  Analyse my soil
                  <ArrowRight size={17} />
                </Link>

                <Link to="/" className="welcome-secondary-button">
                  Discover NELVIORA
                </Link>
              </div>
            </div>

            <div className="welcome-art">
              <div className="art-circle art-circle-one" />
              <div className="art-circle art-circle-two" />
              <div className="art-sun">
                <Sun size={34} />
              </div>
              <div className="art-plant art-plant-one">
                <Sprout size={105} strokeWidth={1.1} />
              </div>
              <div className="art-plant art-plant-two">
                <Sprout size={73} strokeWidth={1.1} />
              </div>
              <div className="art-ground" />
              <div className="art-label">
                <Activity size={15} />
                Growing smarter, together
              </div>
            </div>
          </section>

          <section className="dashboard-overview">
            <div className="section-heading">
              <div>
                <span className="section-kicker">YOUR FARM AT A GLANCE</span>
                <h2>Farm overview</h2>
              </div>
              <span className="demo-indicator">
                <span /> Demo workspace
              </span>
            </div>

            <div className="overview-grid">
              <div className="overview-card">
                <div className="overview-card-top">
                  <span className="overview-icon icon-green">
                    <MapPin size={20} />
                  </span>
                  <span className="overview-card-label">FARM PROFILE</span>
                </div>
                <h3>Not added yet</h3>
                <p>Add your farm location and field details.</p>
                <Link to="/farmer/farm">
                  Add farm details <ArrowUpRight size={15} />
                </Link>
              </div>

              <div className="overview-card">
                <div className="overview-card-top">
                  <span className="overview-icon icon-orange">
                    <Wheat size={20} />
                  </span>
                  <span className="overview-card-label">ACTIVE CROP</span>
                </div>
                <h3>No active crop</h3>
                <p>Start by recording your crop cycle.</p>
                <Link to="/farmer/crops">
                  Plan a crop <ArrowUpRight size={15} />
                </Link>
              </div>

              <div className="overview-card">
                <div className="overview-card-top">
                  <span className="overview-icon icon-blue">
                    <FlaskConical size={20} />
                  </span>
                  <span className="overview-card-label">SOIL REPORTS</span>
                </div>
                <h3>0 reports</h3>
                <p>Your uploaded soil reports will appear here.</p>
                <Link to="/farmer/soil">
                  Upload report <ArrowUpRight size={15} />
                </Link>
              </div>

              <div className="overview-card">
                <div className="overview-card-top">
                  <span className="overview-icon icon-purple">
                    <CalendarDays size={20} />
                  </span>
                  <span className="overview-card-label">CROP HISTORY</span>
                </div>
                <h3>Ready to begin</h3>
                <p>Build your farm's season-by-season memory.</p>
                <Link to="/farmer/history">
                  Explore history <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </section>

          <section className="dashboard-features">
            <div className="section-heading">
              <div>
                <span className="section-kicker">INTELLIGENCE FOR EVERY FARM</span>
                <h2>Your farming intelligence</h2>
                <p className="section-description">
                  Six connected capabilities. One smarter farming journey.
                </p>
              </div>
              <span className="feature-count">06 MODULES</span>
            </div>

            <div className="dashboard-feature-grid">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <article
                    className={`dashboard-feature-card ${feature.color}`}
                    key={feature.number}
                  >
                    <div className="feature-card-top">
                      <span className="feature-number">{feature.number}</span>
                      <span className="feature-card-icon">
                        <Icon size={23} />
                      </span>
                    </div>

                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>

                    <Link to={feature.path} className="feature-card-link">
                      {feature.status}
                      <ArrowUpRight size={17} />
                    </Link>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="dashboard-bottom-grid">
            <div className="dashboard-panel activity-panel">
              <div className="panel-heading">
                <div>
                  <span className="section-kicker">YOUR WORKSPACE</span>
                  <h2>Recent activity</h2>
                </div>
                <Clock3 size={19} />
              </div>

              <div className="activity-list">
                {activities.map((activity, index) => {
                  const Icon = activity.icon;

                  return (
                    <div className="activity-item" key={index}>
                      <div className={`activity-icon ${activity.color}`}>
                        <Icon size={19} />
                      </div>
                      <div className="activity-info">
                        <strong>{activity.title}</strong>
                        <p>{activity.description}</p>
                      </div>
                      <span className="activity-time">{activity.time}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="dashboard-panel season-panel">
              <div className="panel-heading">
                <div>
                  <span className="section-kicker">PLAN AHEAD</span>
                  <h2>Your next season</h2>
                </div>
                <TrendingUp size={20} />
              </div>

              <div className="season-illustration">
                <div className="season-sun">
                  <Sun size={27} />
                </div>
                <div className="season-field">
                  <Sprout size={48} />
                  <Sprout size={62} />
                  <Sprout size={43} />
                </div>
              </div>

              <h3>Every season starts with a decision.</h3>
              <p>
                Add your soil report and farm details to begin planning
                your next crop with meaningful insights.
              </p>

              <Link to="/farmer/crops" className="season-link">
                Start crop planning <ArrowRight size={17} />
              </Link>
            </div>
          </section>

          <footer className="farmer-footer">
            <Link to="/" className="footer-brand">
              <Sprout size={19} />
              NELVIORA AI
            </Link>
            <span>Every Season Learns. Every Farm Improves.</span>
            <span>Built for a sustainable tomorrow.</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default FarmerDashboard;
