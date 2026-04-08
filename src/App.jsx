import { useEffect, useMemo, useState } from "react";
import { profile, navigation, values, experiences, projects, competencies, socialLinks, inquiries } from "./data";

function App() {
  const [activeSection, setActiveSection] = useState("about");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    inquiry: inquiries[0],
    message: "",
  });
  const [submitState, setSubmitState] = useState("idle");
  const [submitMessage, setSubmitMessage] = useState("Submissions go straight to my inbox.");

  const year = useMemo(() => new Date().getFullYear(), []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          setActiveSection(visible.target.id);
        }
      },
      {
        rootMargin: "-30% 0px -40% 0px",
        threshold: [0.2, 0.45, 0.7],
      },
    );

    navigation.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = new FormData(form);

    setSubmitState("submitting");
    setSubmitMessage("Sending...");

    fetch(window.location.pathname, {
      method: "POST",
      body: payload,
    })
      .then(async (response) => {
        const contentType = response.headers.get("content-type") || "";
        const result = contentType.includes("application/json")
          ? await response.json()
          : { message: await response.text() };

        if (!response.ok) {
          throw new Error(result.message || "Something went wrong.");
        }

        setSubmitState("success");
        setSubmitMessage(result.message || "Thanks. I will get back to you.");
        setFormData({
          name: "",
          email: "",
          inquiry: inquiries[0],
          message: "",
        });
      })
      .catch((error) => {
        setSubmitState("error");
        setSubmitMessage(error.message || "The form could not be submitted.");
      });
  };

  return (
    <div className="page-shell">
        <div className="paper-grain" aria-hidden="true" />
        <header className="site-header">
          <nav className="site-nav">
            <div className="nav-links" aria-label="Primary">
              {navigation.map((item) => (
              <a
                key={item.id}
                className={activeSection === item.id ? "nav-link is-active" : "nav-link"}
                href={`#${item.id}`}
              >
                {item.label}
              </a>
              ))}
            </div>
            <a className="button button-primary nav-cta" href={profile.primaryCta.href}>
              {profile.primaryCta.label}
            </a>
          </nav>
        </header>

      <main>
        <section className="hero reveal" id="about">
          <div className="hero-copy">
            <p className="eyebrow">{profile.title}</p>
            <h1>
              {profile.name} <span>{profile.surname}</span>
            </h1>
            <p className="hero-lead">{profile.lead}</p>
            <div className="hero-actions">
              <a className="button button-primary" href={profile.primaryCta.href}>
                {profile.primaryCta.label}
              </a>
              <a className="button button-secondary" href={profile.secondaryCta.href}>
                {profile.secondaryCta.label}
              </a>
            </div>
            <div className="hero-meta">
              <span className="meta-line" />
              <p>{profile.contactLine}</p>
            </div>
          </div>

          <aside className="hero-aside reveal reveal-delay-1">
            <p className="hero-quote">“{profile.heroQuote}”</p>
            <div className="value-list">
              {values.map((value) => (
                <div className="value-item" key={value}>
                  <span className="value-dot" aria-hidden="true" />
                  <span>{value}</span>
                </div>
              ))}
            </div>
          </aside>
        </section>

        <section className="section surface-panel reveal" id="experience">
          <div className="section-grid">
            <div className="section-intro">
              <p className="eyebrow">Background</p>
              <h2>Work History</h2>
              <p>
                Consulting, senior frontend roles, and product work across
                marketplaces, ecommerce, fintech, internal tools, and
                conversational AI.
              </p>
            </div>

            <div className="timeline">
              {experiences.map((item, index) => (
                <article
                  className={`timeline-item reveal reveal-delay-${(index % 4) + 1}`}
                  key={`${item.role}-${item.company}-${item.period}`}
                >
                  <div className="timeline-heading">
                    <h3>{item.role}</h3>
                    <span>{item.period}</span>
                  </div>
                  <p className="timeline-company">{item.company}</p>
                  <ul>
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section reveal" id="projects">
          <div className="section-heading section-heading-center">
            <p className="eyebrow">Selected Proof</p>
            <h2>Shipped work</h2>
          </div>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <article
                className={`${project.layout} reveal reveal-delay-${(index % 3) + 1}`}
                key={project.title}
              >
                <div className="project-copy">
                  <div className="project-header">
                    <h3>{project.title}</h3>
                    <a
                      aria-label={`Open ${project.title}`}
                      className="project-link"
                      href={project.href}
                    >
                      ↗
                    </a>
                  </div>
                  <p>{project.description}</p>
                </div>
                <div className="chip-row">
                  {project.tags.map((tag) => (
                    <span className="chip" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section competencies reveal">
          <div className="competency-grid">
            <div>
              <p className="eyebrow">What I work with</p>
              <div className="competency-list">
                {competencies.map((group, index) => (
                  <article
                    className={`competency-card reveal reveal-delay-${(index % 4) + 1}`}
                    key={group.title}
                  >
                    <h3>{group.title}</h3>
                    <p>{group.items}</p>
                  </article>
                ))}
              </div>
            </div>

            <aside className="quote-card reveal reveal-delay-2">
              <div className="proof-stack" aria-label="Selected proof points">
                {profile.proofStats.map((item) => (
                  <div className="proof-item" key={item.label}>
                    <p className="proof-value">{item.value}</p>
                    <p className="proof-label">{item.label}</p>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <section className="contact section reveal" id="contact">
          <div className="section-heading section-heading-center">
            <p className="eyebrow">Get in touch</p>
            <h2>
              Got a frontend problem that needs <span>someone who ships?</span>
            </h2>
            <div className="contact-meta">
              <a href="mailto:mike.easley@gmail.com">mike.easley@gmail.com</a>
              <p>Tell me what is shipping, what is stuck, or what feels rough.</p>
            </div>
          </div>

          <form
            className="contact-form reveal reveal-delay-2"
            data-static-form-name="contact"
            onSubmit={handleSubmit}
          >
            <input name="static-form-name" type="hidden" value="contact" />
            <div className="contact-row">
              <label className="field">
                <span>Name</span>
                <input
                  name="name"
                  onChange={handleChange}
                  placeholder="Your name"
                  type="text"
                  value={formData.name}
                />
              </label>

              <label className="field">
                <span>Email</span>
                <input
                  name="email"
                  onChange={handleChange}
                  placeholder="you@company.com"
                  required
                  type="email"
                  value={formData.email}
                />
              </label>
            </div>

            <div className="contact-row field-row-secondary">
              <label className="field">
                <span>Inquiry Type</span>
                <select name="inquiry" onChange={handleChange} value={formData.inquiry}>
                  {inquiries.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="field field-message">
              <span>Message</span>
              <textarea
                name="message"
                onChange={handleChange}
                placeholder="Tell me about your project"
                rows="4"
                value={formData.message}
              />
            </label>

            <div className="contact-actions">
              <button className="button button-primary" disabled={submitState === "submitting"} type="submit">
                {submitState === "submitting" ? "Sending..." : "Send Message"}
              </button>
              <p className={`form-note ${submitState !== "idle" ? `is-${submitState}` : ""}`}>
                {submitMessage}
              </p>
            </div>
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <p>© {year} Michael Patrick Easley.</p>
        <div className="footer-links">
          {socialLinks.map((link) => (
            <a
              href={link.href}
              key={link.label}
              rel={link.href.startsWith("https") ? "noreferrer" : undefined}
              target={link.href.startsWith("https") ? "_blank" : undefined}
            >
              {link.label}
            </a>
          ))}
        </div>
      </footer>
    </div>
  );
}

export default App;
