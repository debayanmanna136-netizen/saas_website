import ScrollReveal from './ScrollReveal';

const T = {
  cream: { bg: '#f5f0e8', border: 'var(--border)', txt: 'var(--charcoal)', sub: 'var(--text-secondary)' },
  sage:  { bg: '#4a6741', border: '#4a6741',       txt: '#ffffff',         sub: 'rgba(255,255,255,0.75)' },
  sand:  { bg: '#c9b99a', border: '#c9b99a',       txt: '#2c2a27',         sub: '#5c4a3a' },
  light: { bg: '#eef3ec', border: 'rgba(143,170,139,0.3)', txt: 'var(--charcoal)', sub: 'var(--text-secondary)' },
  terra: { bg: '#c47a5a', border: '#c47a5a',       txt: '#ffffff',         sub: 'rgba(255,255,255,0.8)' },
  bark:  { bg: '#e8e0d5', border: 'var(--border)', txt: 'var(--charcoal)', sub: 'var(--text-secondary)' },
};

export default function FeaturesSection() {
  return (
    <section id="features">
      <div className="container">
        {/* Header */}
        <ScrollReveal>
          <div style={{textAlign:'center', marginBottom:'3.5rem'}}>
            <h2 className="section-title" style={{fontSize:'clamp(2rem,4vw,2.8rem)'}}>Natural tools for unnatural growth.</h2>
            <p className="section-subtitle" style={{margin:'0.75rem auto 0', textAlign:'center'}}>
              Everything you need to nurture your audience, without the sterile feeling of traditional enterprise software.
            </p>
          </div>
        </ScrollReveal>

        {/* Top trio — same layout as bottom trio */}
        <div className="feat-trio">
          {[
            { theme: T.light, img: '/illustrations/automation.png', title:'Organic Automation', desc:'Watch your repetitive tasks prune themselves. Our gentle automation flows feel less like programming and more like tending a garden.' },
            { theme: T.sage,  img: '/illustrations/community.png',  title:'Community First',    desc:'Build networks that thrive organically. Foster real connections that grow stronger over time.' },
            { theme: T.sand,  img: '/illustrations/security.png',   title:'Secure Roots',       desc:'Bank-grade security wrapped in a warm interface. Your data stays deeply protected.' },
          ].map((f, i) => (
            <ScrollReveal key={f.title} delay={(i+1) as 1|2|3}>
              <div className="feat-card feat-card--trio" style={{background: f.theme.bg, borderColor: f.theme.border, height:'100%'}}>
                <img src={f.img} alt={f.title} className="feat-illus-trio" loading="lazy" />
                <h3 className="feat-card-title" style={{color: f.theme.txt}}>{f.title}</h3>
                <p className="feat-card-desc" style={{color: f.theme.sub}}>{f.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Wide card — Seamless Integrations */}
        <ScrollReveal>
          <div className="feat-card feat-card--wide" style={{marginTop:'1.5rem', background: T.bark.bg, borderColor: T.bark.border}}>
            <div>
              <div className="feat-card-icon" style={{background:'rgba(92,74,58,0.12)'}}>🔗</div>
              <h3 className="feat-card-title">Seamless Integrations</h3>
              <p className="feat-card-desc">Connect Terra with the tools you already use. It&apos;s like planting companions in a garden.</p>
            </div>
            <img src="/illustrations/integrations.png" alt="Integrations" className="feat-illus-wide" loading="lazy" />
          </div>
        </ScrollReveal>

        {/* Bottom trio — same layout */}
        <div className="feat-trio" style={{marginTop:'1.5rem'}}>
          {[
            { theme: T.cream, img: '/illustrations/recycling.png',       title:'Resource Recycling',  desc:'Easily reuse components and templates across your workspace, reducing digital waste.' },
            { theme: T.light, img: '/illustrations/rooted-security.png', title:'Rooted Security',     desc:'Enterprise-grade protection that feels invisible, securing your data like roots in rich soil.' },
            { theme: T.terra, img: '/illustrations/canopy.png',          title:'Community Canopy',    desc:'Collaborate under a shared canopy. Real-time syncing and gentle notifications keep everyone aligned.' },
          ].map((f, i) => (
            <ScrollReveal key={f.title} delay={(i+1) as 1|2|3}>
              <div className="feat-card feat-card--trio" style={{background: f.theme.bg, borderColor: f.theme.border, height:'100%'}}>
                <img src={f.img} alt={f.title} className="feat-illus-trio" loading="lazy" />
                <h3 className="feat-card-title" style={{color: f.theme.txt}}>{f.title}</h3>
                <p className="feat-card-desc" style={{color: f.theme.sub}}>{f.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom strip */}
        <ScrollReveal>
          <div className="feat-roots-strip">
            <div className="feat-roots-image-wrap">
              <img src="/illustrations/tree-roots.png" alt="Tree with roots" className="feat-roots-image" loading="lazy" />
            </div>
            <div className="feat-roots-text">
              <h3 style={{fontFamily:'DM Serif Display, serif', fontSize:'clamp(1.6rem,3vw,2.2rem)', color:'var(--charcoal)', marginBottom:'1rem', lineHeight:1.25}}>
                Grounded in stability, ready for growth.
              </h3>
              <p style={{fontSize:'0.95rem', color:'var(--text-secondary)', lineHeight:1.75, marginBottom:'1.5rem'}}>
                We believe software shouldn&apos;t feel like a clinical environment. Terra is built to be a natural extension of your mind, providing the deep roots necessary for your ideas to branch out and flourish without technical friction.
              </p>
              {['Zero-friction onboarding','Calm, distraction-free interface','Sustainable pacing tools'].map(item => (
                <div key={item} style={{display:'flex', alignItems:'center', gap:'0.6rem', marginBottom:'0.6rem'}}>
                  <span style={{width:20, height:20, borderRadius:'50%', background:'var(--sage)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.65rem', color:'white', flexShrink:0}}>✓</span>
                  <span style={{fontSize:'0.9rem', color:'var(--text-secondary)'}}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
