'use client';
import ScrollReveal from './ScrollReveal';

const LOGOS = ['Basecamp','Notion','Linear','Loom','Figma','Vercel','Arc','Raycast','Basecamp','Notion','Linear','Loom','Figma','Vercel','Arc','Raycast'];
const avatarColors = ['#8faa8b','#c9b99a','#c47a5a','#6b8c66'];
const initials = ['A','B','C','D'];

export default function HeroSection() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  return (
    <>
      <section id="hero">
        <div className="container">
          <div className="hero-layout">
            {/* Left text */}
            <div className="hero-text">
              <ScrollReveal>
                <div className="hero-badge"><span className="pulse"/>Rooted in Nature. Built for Growth.</div>
              </ScrollReveal>
              <ScrollReveal delay={1}>
                <h1 className="hero-title">Grow your business <em>organically.</em></h1>
              </ScrollReveal>
              <ScrollReveal delay={2}>
                <p className="hero-subtitle">Terra provides the tools you need to cultivate meaningful customer relationships without feeling artificial. Warm, intuitive, and grounded.</p>
              </ScrollReveal>
              <ScrollReveal delay={3}>
                <div className="hero-actions">
                  <button className="btn-primary" onClick={() => scrollTo('cta')}>Start Cultivating →</button>
                  <button className="btn-secondary" onClick={() => scrollTo('features')}>View Demo</button>
                </div>
                <div className="trust-bar">
                  <div className="trust-avatars">
                    {initials.map((init, i) => (
                      <div key={i} className="trust-avatar" style={{ background: avatarColors[i] }}>{init}</div>
                    ))}
                  </div>
                  <p className="trust-text">Trusted by <strong>10,000+</strong> mindful companies.</p>
                </div>
              </ScrollReveal>
            </div>

            {/* Right visual — product mockup */}
            <ScrollReveal delay={2} scale>
              <div className="hero-mockup-wrap">
                <div className="hero-mockup-bg" />
                <div className="hero-mockup-card hero-mockup-card--back" />
                <div className="hero-mockup-card hero-mockup-card--mid" />
                <div className="hero-mockup-card hero-mockup-card--front">
                  <div className="mockup-row">
                    <span className="mockup-dot" style={{background:'#8faa8b'}}/>
                    <span className="mockup-dot" style={{background:'#c9b99a'}}/>
                    <span className="mockup-dot" style={{background:'#c47a5a'}}/>
                  </div>
                  <div className="mockup-bar" style={{width:'70%'}}/>
                  <div className="mockup-bar" style={{width:'50%', opacity:0.5}}/>
                  <div className="mockup-chart">
                    {[40,65,50,80,60,90,75].map((h,i)=>(
                      <div key={i} className="mockup-bar-chart" style={{height:`${h}%`}}/>
                    ))}
                  </div>
                  <div className="mockup-bar" style={{width:'55%', opacity:0.4, marginTop:'0.5rem'}}/>
                </div>
                <div className="mockup-badge-float">✓ Flow Executed</div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Trusted by strip */}
        <div className="hero-orgs-strip">
          <div className="container">
            <p className="orgs-label">Rooted in top organizations</p>
            <div className="orgs-icons">
              {['🌿','🔔','💧','🍃','🌱'].map((icon, i) => (
                <span key={i} className="orgs-icon">{icon}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Logo marquee */}
      <div className="logo-strip">
        <div className="logo-strip-inner">
          {LOGOS.map((l, i) => <span key={i} className="logo-pill">{l}</span>)}
        </div>
      </div>
    </>
  );
}
