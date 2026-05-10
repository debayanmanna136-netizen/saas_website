import ScrollReveal from './ScrollReveal';

export default function AboutSection() {
  return (
    <section id="about" style={{paddingBottom:'6rem'}}>
      <div className="container">
        {/* Header centered */}
        <ScrollReveal>
          <div style={{textAlign:'center', marginBottom:'2.5rem'}}>
            <h2 className="section-title" style={{fontSize:'clamp(2rem,4vw,3rem)'}}>Rooted in Nature, Built for Connection.</h2>
            <p className="section-subtitle" style={{margin:'0.75rem auto 0', textAlign:'center', maxWidth:520}}>
              We believe in creating spaces that feel grounded, warm, and inherently human. Our mission is to bridge the gap between technology and the natural world.
            </p>
          </div>
        </ScrollReveal>

        {/* Full-width forest hero image */}
        <ScrollReveal scale>
          <div className="about-hero-img-wrap">
            <img
              src="/illustrations/forest-hero.png"
              alt="Stylized forest landscape"
              className="about-hero-img"
              loading="lazy"
            />
          </div>
        </ScrollReveal>

        {/* Principles bento grid */}
        <div style={{marginTop:'3.5rem'}}>
          <ScrollReveal>
            <h3 style={{fontFamily:'DM Serif Display,serif', fontSize:'1.5rem', color:'var(--moss)', textAlign:'center', marginBottom:'2rem'}}>Our Core Principles</h3>
          </ScrollReveal>
          <div className="principles-bento">
            {/* Row 1: small + large */}
            <ScrollReveal className="pb-cell pb-sm pb-white">
              <div className="pb-content">
                <div className="pb-icon">🌿</div>
                <h4 className="pb-title">Organic Growth</h4>
                <p className="pb-desc">We build systems that evolve naturally with our users, preferring sustainable progress over rapid disruption.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={1} className="pb-cell pb-lg pb-sage">
              <div className="pb-content">
                <div className="pb-icon" style={{fontSize:'2.5rem', opacity:0.4, position:'absolute', right:'1.5rem', top:'1.5rem'}}>🤲</div>
                <h4 className="pb-title" style={{color:'white', fontSize:'1.2rem'}}>Human-Centric Warmth</h4>
                <p className="pb-desc" style={{color:'rgba(255,255,255,0.8)'}}>Technology shouldn&apos;t feel clinical. We prioritize approachable design, warm earthy tones, and interfaces that feel like a welcoming space rather than a sterile machine.</p>
              </div>
            </ScrollReveal>

            {/* Row 2: large + medium */}
            <ScrollReveal delay={1} className="pb-cell pb-lg pb-white">
              <div className="pb-content">
                <div className="pb-icon">🌍</div>
                <h4 className="pb-title">Grounded Connections</h4>
                <p className="pb-desc">We foster communities rooted in shared values. Every interaction is designed to build trust and long-lasting relationships.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={2} className="pb-cell pb-sm pb-sand">
              <div className="pb-content">
                <div className="pb-icon">🌅</div>
                <h4 className="pb-title">Clear Horizons</h4>
                <p className="pb-desc">Transparency in everything we do, from our pricing to our environmental impact.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
