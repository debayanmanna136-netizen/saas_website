'use client';
import ScrollReveal from './ScrollReveal';

export default function CtaSection() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  return (
    <section id="cta" style={{padding:'7rem 2rem'}}>
      <div style={{position:'absolute',inset:0,overflow:'hidden',pointerEvents:'none'}}>
        <div className="cta-bg-circle" style={{width:500,height:500,top:-100,right:-100}}/>
        <div className="cta-bg-circle" style={{width:350,height:350,bottom:-80,left:-80}}/>
      </div>
      <div className="cta-inner">
        <ScrollReveal>
          <div className="section-label" style={{color:'var(--sage)',background:'rgba(143,170,139,0.12)',borderColor:'rgba(143,170,139,0.25)',margin:'0 auto 1.5rem'}}>
            <span className="dot" style={{background:'var(--sage)'}}/>Ready to Begin
          </div>
          <h2>Ready to plant the seed?</h2>
          <p>Join thousands of businesses growing organically with Terra. Start your free 14-day trial today — no credit card required.</p>
          <div className="cta-actions">
            <button className="btn-cream" onClick={()=>scrollTo('pricing')}>Start Free Trial</button>
            <button className="btn-ghost" onClick={()=>scrollTo('features')}>Explore Features</button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
