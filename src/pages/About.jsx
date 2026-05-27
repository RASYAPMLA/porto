import React from 'react';
import { Award, Briefcase, Code, Sparkles, BookOpen, Star } from 'lucide-react';
import BentoCard from '../components/BentoCard';

function About() {
  return (
    <div className="about-page">
      <div className="about-intro">
        <span className="about-tag">
          <BookOpen size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
          Biography
        </span>
        <h1 className="about-title">My Coding Journey</h1>
        <p className="about-subtitle">Frontend engineer, UX enthusiast, and digital designer based in Jakarta.</p>
      </div>

      <div className="about-grid">
        {/* Profile Details */}
        <BentoCard className="about-card-profile">
          <div className="profile-top">
            <div className="profile-large-avatar" style={{ background: 'var(--grad-blue-accent)' }}>F</div>
            <div className="profile-meta">
              <h2>Faisal Rasya</h2>
              <p>Frontend Developer & Interface Designer</p>
            </div>
          </div>
          <p className="profile-paragraph">
            I am a self-taught engineer with a deep appreciation for hardware and software design interfaces. Inspired by physical industrial design principles, I build web solutions where user satisfaction is defined by smooth micro-animations, clear grid lines, and functional minimalism.
          </p>
        </BentoCard>

        {/* Philosophy Card */}
        <BentoCard className="about-card-philosophy">
          <div className="card-title">
            <Star style={{ color: 'var(--accent-blue-bright)' }} />
            Core Philosophy
          </div>
          <div className="philosophy-items">
            <div className="philosophy-item">
              <h4>Apple-Inspired Minimalism</h4>
              <p>Prioritizing negative space, gorgeous drop shadows, and subtle gradients.</p>
            </div>
            <div className="philosophy-item">
              <h4>Performant Engineering</h4>
              <p>Optimizing bundling, state-management, and rendering to achieve high core web vitals.</p>
            </div>
          </div>
        </BentoCard>

        {/* Coding Timeline / Milestones */}
        <BentoCard className="about-card-timeline">
          <div className="card-title">
            <Briefcase style={{ color: 'var(--accent-blue-bright)' }} />
            Journey Timeline
          </div>
          <div className="timeline-container">
            
            <div className="timeline-step">
              <div className="timeline-dot-active"></div>
              <div className="timeline-content">
                <span className="timeline-date">2024 — Present</span>
                <h4>Senior UI / Frontend Developer</h4>
                <p>Lead engineer for styling systems, UI templates, and component design patterns at local agency projects.</p>
              </div>
            </div>
            
            <div className="timeline-step">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-date">2022 — 2024</span>
                <h4>Freelance Web Developer</h4>
                <p>Constructed customized portfolios, landing pages, and interactive WebGL canvas landing grids for global clients.</p>
              </div>
            </div>
            
            <div className="timeline-step">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-date">2021</span>
                <h4>First Lines of Code</h4>
                <p>Learnt core foundations of CSS layout engines, responsive media design, and vanilla Javascript scripting.</p>
              </div>
            </div>

          </div>
        </BentoCard>
      </div>
    </div>
  );
}

export default About;
