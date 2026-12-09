"use client";

import { useState, type FormEvent } from "react";
import { Icon, type IconName } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Modal } from "@/components/ui/modal";

const features: {
  icon: IconName;
  title: string;
  description: string;
}[] = [
  {
    icon: "layers",
    title: "Everything in one place",
    description: "Keep projects, conversations, and important files together.",
  },
  {
    icon: "target",
    title: "Know what comes next",
    description: "Set clear priorities and help everyone focus on their next task.",
  },
  {
    icon: "bar-chart",
    title: "See your progress",
    description: "Follow project updates, spot blockers, and celebrate team wins.",
  },
];

const projects = [
  { name: "Website refresh", progress: 72, color: "green" },
  { name: "Mobile app", progress: 48, color: "purple" },
  { name: "Brand launch", progress: 35, color: "orange" },
];

const testimonials = [
  {
    quote: "Our team spends less time coordinating and more time making great work.",
    name: "Olivia Chen",
    role: "Head of Product",
    initials: "OC",
  },
  {
    quote: "It’s easy to see what matters and keep the whole team moving forward.",
    name: "Marcus Rivera",
    role: "Co-founder",
    initials: "MR",
  },
  {
    quote: "Our projects are finally organized in a way that feels simple and clear.",
    name: "Priya Kapoor",
    role: "Design Director",
    initials: "PK",
  },
];

function ProductPreview() {
  return (
    <div
      aria-label="Example Northstar team dashboard"
      className="dashboard"
      id="product"
      role="region"
    >
      <div className="dashboard-header">
        <a aria-label="Northstar home" className="dashboard-brand" href="#home">
          <span aria-hidden="true">✳</span> northstar
        </a>
        <Badge dot tone="lime">Your team workspace</Badge>
      </div>

      <div className="dashboard-welcome">
        <div>
          <p>YOUR TEAM AT A GLANCE</p>
          <h2>Good morning, Olivia!</h2>
          <span>Here’s what your team is working on this week.</span>
        </div>
        <div aria-label="Three team members" className="team-avatars">
          <span>O</span>
          <span>M</span>
          <span>P</span>
        </div>
      </div>

      <div className="dashboard-stats">
        <div>
          <span>Tasks completed</span>
          <strong>24</strong>
        </div>
        <div>
          <span>Projects on track</span>
          <strong>6</strong>
        </div>
        <div>
          <span>Team check-ins</span>
          <strong>12</strong>
        </div>
      </div>

      <div className="project-list">
        <h3>This week’s projects</h3>
        {projects.map((project) => (
          <div className="project-row" key={project.name}>
            <span className={`project-dot project-dot--${project.color}`} aria-hidden="true" />
            <strong>{project.name}</strong>
            <div
              aria-label={`${project.name}: ${project.progress}% complete`}
              aria-valuemax={100}
              aria-valuemin={0}
              aria-valuenow={project.progress}
              className={`project-progress project-progress--${project.color}`}
              role="progressbar"
            >
              <span style={{ width: `${project.progress}%` }} />
            </div>
            <span className="project-percentage">{project.progress}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  const [signupOpen, setSignupOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function openSignup() {
    setSubmitted(false);
    setSignupOpen(true);
  }

  function closeSignup() {
    setSignupOpen(false);
  }

  function handleSignup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <SiteHeader onGetStarted={openSignup} />

      <main>
        <section className="hero-section" id="home">
          <div className="container">
            <Badge className="hero-badge" dot tone="lime">
              A clearer way to work together
            </Badge>
            <h1>Make great work happen <span>together.</span></h1>
            <p className="hero-description">
              Bring your projects, people, and progress into one friendly workspace.
            </p>
            <div className="hero-actions">
              <Button onClick={openSignup} size="large">
                Get started for free <Icon name="arrow-right" size={17} />
              </Button>
              <a className="text-link" href="#product">See how it works</a>
            </div>
            <p className="hero-note">Free to start. No credit card needed.</p>
            <ProductPreview />
          </div>
        </section>

        <section aria-labelledby="features-title" className="section" id="features">
          <div className="container">
            <div className="section-heading">
              <Badge tone="purple">THE NORTHSTAR WAY</Badge>
              <h2 id="features-title">A little more focus. <span>A lot more flow.</span></h2>
              <p>Everything your team needs to turn good ideas into great work.</p>
            </div>
            <div className="features-grid">
              {features.map((feature) => (
                <Card className="feature-card" key={feature.title}>
                  <span className="feature-icon">
                    <Icon name={feature.icon} size={22} />
                  </span>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="showcase-title" className="section showcase-section" id="components">
          <div className="container">
            <div className="section-heading showcase-heading">
              <Badge tone="lime">THE NORTHSTAR UI KIT</Badge>
              <h2 id="showcase-title">Simple by design. <span>Ready for anything.</span></h2>
              <p>A few reusable building blocks behind the Northstar experience.</p>
            </div>
            <div className="showcase-grid">
              <Card className="showcase-card">
                <div className="showcase-card-heading">
                  <span className="showcase-number">01</span>
                  <div>
                    <h3>Buttons</h3>
                    <p>Clear actions for every moment.</p>
                  </div>
                </div>
                <div className="button-examples">
                  <Button onClick={openSignup} size="small">
                    Primary action <Icon name="arrow-right" size={14} />
                  </Button>
                  <Button onClick={openSignup} size="small" variant="secondary">
                    Secondary
                  </Button>
                  <Button onClick={openSignup} size="small" variant="ghost">
                    Learn more
                  </Button>
                </div>
                <span className="showcase-caption">PRIMARY · SECONDARY · GHOST</span>
              </Card>

              <Card className="showcase-card">
                <div className="showcase-card-heading">
                  <span className="showcase-number">02</span>
                  <div>
                    <h3>Badges</h3>
                    <p>Small details, easy to spot.</p>
                  </div>
                </div>
                <div className="badge-examples">
                  <Badge dot tone="lime">In progress</Badge>
                  <Badge dot tone="purple">On track</Badge>
                  <Badge tone="neutral">Just shipped</Badge>
                </div>
                <span className="showcase-caption">STATUS · LABEL · UPDATE</span>
              </Card>

              <Card className="showcase-card">
                <div className="showcase-card-heading">
                  <span className="showcase-number">03</span>
                  <div>
                    <h3>Cards</h3>
                    <p>Flexible surfaces for useful content.</p>
                  </div>
                </div>
                <Card className="mini-card">
                  <span className="mini-card-icon">N</span>
                  <span>
                    <strong>Project brief</strong>
                    <small>Updated just now</small>
                  </span>
                  <span aria-hidden="true" className="mini-card-arrow">↗</span>
                </Card>
                <span className="showcase-caption">COMPOSABLE · RESPONSIVE</span>
              </Card>

              <Card className="showcase-card">
                <div className="showcase-card-heading">
                  <span className="showcase-number">04</span>
                  <div>
                    <h3>Modal</h3>
                    <p>Focused interactions, right when you need them.</p>
                  </div>
                </div>
                <div className="modal-example">
                  <span aria-hidden="true" className="modal-example-icon">✳</span>
                  <span>Want to see Northstar in action?</span>
                  <Button onClick={openSignup} size="small" variant="secondary">
                    Open modal
                  </Button>
                </div>
                <span className="showcase-caption">ACCESSIBLE · DISMISSIBLE</span>
              </Card>
            </div>
            <p className="showcase-note">
              <span aria-hidden="true">i</span>
              Try a button or open the modal to see the components in action.
            </p>
          </div>
        </section>

        <section aria-labelledby="testimonials-title" className="section testimonials-section" id="testimonials">
          <div className="container">
            <div className="section-heading">
              <Badge tone="purple">KIND WORDS, REAL TEAMS</Badge>
              <h2 id="testimonials-title">Teams do their best work <span>together.</span></h2>
              <p>Here’s what teams say about finding their flow with Northstar.</p>
            </div>
            <div className="testimonials-grid">
              {testimonials.map((testimonial) => (
                <Card className="testimonial-card" key={testimonial.name}>
                  <p className="testimonial-stars" aria-label="5 out of 5 stars">★★★★★</p>
                  <blockquote>“{testimonial.quote}”</blockquote>
                  <div className="testimonial-person">
                    <span className="testimonial-avatar">{testimonial.initials}</span>
                    <span>
                      <strong>{testimonial.name}</strong>
                      <small>{testimonial.role}</small>
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

      </main>

      <SiteFooter />

      <Modal
        description="Try Northstar free. No credit card needed."
        onClose={closeSignup}
        open={signupOpen}
        title={submitted ? "Thanks for signing up!" : "Start your free workspace"}
      >
        {submitted ? (
          <div aria-live="polite" className="signup-success" role="status">
            <p>Thanks for your interest in Northstar. We’ll be in touch soon.</p>
            <Button onClick={closeSignup}>Close</Button>
          </div>
        ) : (
          <form className="signup-form" onSubmit={handleSignup}>
            <label htmlFor="signup-name">Your name</label>
            <input autoComplete="name" id="signup-name" name="name" required />
            <label htmlFor="signup-email">Email address</label>
            <input autoComplete="email" id="signup-email" name="email" required type="email" />
            <Button className="signup-submit" type="submit">
              Create my workspace <Icon name="arrow-right" size={16} />
            </Button>
          </form>
        )}
      </Modal>
    </>
  );
}
