'use client';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <span className="nav-logo">Terra</span>
        <ul className="nav-links">
          {[['Features','features'],['Pricing','pricing'],['About','about']].map(([label,id])=>(
            <li key={id}>
              <a href={`#${id}`} onClick={e=>{e.preventDefault();scrollTo(id)}}>{label}</a>
            </li>
          ))}
        </ul>
        <button className="nav-cta" onClick={()=>scrollTo('cta')}>Start Free Trial</button>
        <button className="nav-burger" aria-label="Toggle menu" onClick={()=>setMenuOpen(o=>!o)}>
          <span style={menuOpen?{transform:'rotate(45deg) translate(5px,5px)'}:{}}/>
          <span style={menuOpen?{opacity:0}:{}}/>
          <span style={menuOpen?{transform:'rotate(-45deg) translate(5px,-5px)'}:{}}/>
        </button>
      </nav>
      <div className={`mobile-menu${menuOpen?' open':''}`}>
        {[['Features','features'],['Pricing','pricing'],['About','about']].map(([label,id])=>(
          <a key={id} href={`#${id}`} onClick={e=>{e.preventDefault();scrollTo(id)}}>{label}</a>
        ))}
        <button className="nav-cta" onClick={()=>scrollTo('cta')}>Start Free Trial</button>
      </div>
    </>
  );
}
