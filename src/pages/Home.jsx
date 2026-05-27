import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Sparkles, 
  Code, 
  Cpu, 
  Award, 
  Mail, 
  Download, 
  Briefcase, 
  ChevronRight,
  Send,
  ExternalLink,
  Layers,
  Terminal,
  Globe,
  GitBranch,
  Zap,
  Grid
} from 'lucide-react';
import BentoCard from '../components/BentoCard';

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

function Home() {
  const [downloadStatus, setDownloadStatus] = useState('Download CV');

  const handleDownloadCV = () => {
    setDownloadStatus('Downloading...');
    setTimeout(() => {
      setDownloadStatus('Downloaded! ✓');
      const alertDiv = document.createElement('div');
      alertDiv.style.position = 'fixed';
      alertDiv.style.bottom = '24px';
      alertDiv.style.right = '24px';
      alertDiv.style.background = 'var(--accent-blue)';
      alertDiv.style.color = 'white';
      alertDiv.style.padding = '12px 24px';
      alertDiv.style.borderRadius = '8px';
      alertDiv.style.border = '1px solid var(--border-color)';
      alertDiv.style.boxShadow = 'var(--shadow-md)';
      alertDiv.style.fontFamily = 'var(--font-heading)';
      alertDiv.style.fontWeight = '600';
      alertDiv.style.zIndex = '9999';
      alertDiv.innerText = 'CV Download started successfully!';
      document.body.appendChild(alertDiv);
      
      setTimeout(() => {
        alertDiv.remove();
        setDownloadStatus('Download CV');
      }, 3000);
    }, 1200);
  };

  return (
    <main className="bento-grid">
      
      {/* CENTER HOME TILE (Sharp white typography & Mock IDE Graphic) */}
      <BentoCard className="card-home">
        <div className="home-content">
          <span className="home-tag">
            <Sparkles size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
            Active Portfolio
          </span>
          <h1 className="home-title" style={{ color: '#FFFFFF' }}>Hi, I'm Faisal</h1>
          <p className="home-subtitle" style={{ color: 'var(--text-secondary)' }}>
            Building professional frontend systems and interactive web architectures. Form follows function.
          </p>
          <button className="cv-button" onClick={handleDownloadCV}>
            <Download size={16} />
            {downloadStatus}
          </button>
        </div>

        {/* Flat Minimalist Code Editor Mockup Graphic */}
        <div className="code-editor-container">
          <div className="editor-header">
            <div className="editor-dot"></div>
            <div className="editor-dot"></div>
            <div className="editor-dot"></div>
            <div className="editor-tab">Developer.js</div>
          </div>
          <div className="editor-body">
            <div className="line-code">
              <span className="line-num">1</span>
              <span><span className="code-keyword">const</span> <span className="code-entity">portfolio</span> = &#123;</span>
            </div>
            <div className="line-code">
              <span className="line-num">2</span>
              <span><span className="code-indent">name:</span> <span className="code-string">"Faisal Rasya"</span>,</span>
            </div>
            <div className="line-code">
              <span className="line-num">3</span>
              <span><span className="code-indent">role:</span> <span className="code-string">"Frontend Dev"</span>,</span>
            </div>
            <div className="line-code">
              <span className="line-num">4</span>
              <span><span className="code-indent">focus:</span> <span className="code-string">"High Perf UI"</span>,</span>
            </div>
            <div className="line-code">
              <span className="line-num">5</span>
              <span><span className="code-indent">cleanBorders:</span> <span className="code-keyword">true</span></span>
            </div>
            <div className="line-code">
              <span className="line-num">6</span>
              <span>&#125;;</span>
            </div>
          </div>
        </div>
      </BentoCard>

      {/* ABOUT TILE */}
      <BentoCard className="card-about">
        <div>
          <div className="card-title">
            <Briefcase />
            Biography
          </div>
          <p className="about-bio">
            A software engineer specializing in structuring user interfaces around clean grid boxes, high-contrast layouts, and performant react architectures.
          </p>
        </div>
        <div className="about-footer">
          <div className="avatar">F</div>
          <div className="avatar-info">
            <h4>Faisal Rasya</h4>
            <p>Jakarta, ID</p>
          </div>
        </div>
      </BentoCard>

      {/* CERTIFICATIONS TILE */}
      <BentoCard className="card-certs">
        <div>
          <div className="card-title">
            <Award />
            Credentials
          </div>
          <div className="certs-container">
            <div className="certs-stack">
              <div className="cert-card">
                <div className="cert-icon">
                  <Award />
                </div>
                <div className="cert-info">
                  <h4>Google UX Cert</h4>
                  <p>Product Design</p>
                </div>
              </div>
              <div className="cert-card">
                <div className="cert-icon">
                  <Code />
                </div>
                <div className="cert-info">
                  <h4>React Advanced</h4>
                  <p>Meta Systems</p>
                </div>
              </div>
              <div className="cert-card">
                <div className="cert-icon">
                  <Cpu />
                </div>
                <div className="cert-info">
                  <h4>W3C Frontend</h4>
                  <p>HTML & CSS Core</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          <span>Verified Registry</span>
          <ChevronRight size={14} />
        </div>
      </BentoCard>

      {/* CORE TECHNOLOGIES GRID SECTION (Flat minimalist icon boxes) */}
      <BentoCard className="card-skills">
        <div>
          <div className="card-title">
            <Terminal />
            Core Technologies
          </div>
          <div className="tech-grid-container">
            <div className="tech-icon-box">
              <div className="tech-icon-wrapper"><Code size={18} /></div>
              <span className="tech-name">React</span>
            </div>
            <div className="tech-icon-box">
              <div className="tech-icon-wrapper"><Cpu size={18} /></div>
              <span className="tech-name">JavaScript</span>
            </div>
            <div className="tech-icon-box">
              <div className="tech-icon-wrapper"><Terminal size={18} /></div>
              <span className="tech-name">TypeScript</span>
            </div>
            <div className="tech-icon-box">
              <div className="tech-icon-wrapper"><Grid size={18} /></div>
              <span className="tech-name">CSS Grid</span>
            </div>
            <div className="tech-icon-box">
              <div className="tech-icon-wrapper"><Layers size={18} /></div>
              <span className="tech-name">Node.js</span>
            </div>
            <div className="tech-icon-box">
              <div className="tech-icon-wrapper"><GitBranch size={18} /></div>
              <span className="tech-name">Git</span>
            </div>
            <div className="tech-icon-box">
              <div className="tech-icon-wrapper"><Zap size={18} /></div>
              <span className="tech-name">Vite</span>
            </div>
          </div>
        </div>
      </BentoCard>

      {/* FEATURED EXPERIENCE LIST & CONTACT TILE */}
      <BentoCard className="card-contact">
        <div className="contact-left">
          <div className="contact-header">
            <h2>Contact Channel</h2>
            <p>Connect instantly. Un-glowing 2D flat links.</p>
          </div>
          <div className="contact-links">
            <a href="mailto:faisal@example.com" className="contact-item">
              <div className="contact-icon-wrapper">
                <Mail size={14} />
              </div>
              <div className="contact-details">
                <h4>Email</h4>
                <p>faisal@example.com</p>
              </div>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="contact-item">
              <div className="contact-icon-wrapper">
                <LinkedinIcon />
              </div>
              <div className="contact-details">
                <h4>LinkedIn</h4>
                <p>linkedin/in/faisal</p>
              </div>
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="contact-item">
              <div className="contact-icon-wrapper">
                <GithubIcon />
              </div>
              <div className="contact-details">
                <h4>GitHub</h4>
                <p>github.com/faisal</p>
              </div>
            </a>
            <a href="#ping" className="contact-item" onClick={(e) => { e.preventDefault(); alert("System operational!"); }}>
              <div className="contact-icon-wrapper">
                <Send size={14} />
              </div>
              <div className="contact-details">
                <h4>Status</h4>
                <p>Signal online</p>
              </div>
            </a>
          </div>
        </div>

        {/* Clean Featured Experience List with bold tags and tiny minimalist link icons */}
        <div className="experience-showcase-list">
          <div className="showcase-item">
            <div className="showcase-indicator"></div>
            <div className="showcase-content">
              <div className="showcase-header">
                <h3>Zenith Commerce Platform <span className="showcase-tag-badge">Lead React Dev</span></h3>
              </div>
              <p>Engineered responsive web storefront layout with 99.8% core rendering speed. </p>
            </div>
          </div>
          <div className="showcase-item">
            <div className="showcase-indicator"></div>
            <div className="showcase-content">
              <div className="showcase-header">
                <h3>Apple-Style Bento Builder <span className="showcase-tag-badge">UI Designer</span></h3>
              </div>
              <p>Designed solid, high-contrast structural grid systems and micro-layouts.</p>
            </div>
          </div>
          <NavLink to="/works" className="view-projects-link">
            <span>Show all projects</span>
            <ExternalLink size={12} style={{ marginLeft: '4px', verticalAlign: 'middle' }} />
          </NavLink>
        </div>
      </BentoCard>

    </main>
  );
}

export default Home;
