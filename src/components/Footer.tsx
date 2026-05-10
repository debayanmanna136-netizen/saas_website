export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <span className="nav-logo" style={{color:'var(--sage)'}}>Terra</span>
            <p>Rooted in nature. Built for the future. Helping 10,000+ teams grow organically since 2020.</p>
          </div>
          {[
            { heading: 'Product', links: ['Features', 'Pricing', 'Integrations', 'Changelog'] },
            { heading: 'Company', links: ['About', 'Blog', 'Careers', 'Press'] },
            { heading: 'Support', links: ['Help Center', 'Community', 'Privacy Policy', 'Terms of Service'] },
          ].map(col => (
            <div key={col.heading} className="footer-col">
              <h5>{col.heading}</h5>
              <ul>
                {col.links.map(link => <li key={link}><a href="#">{link}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <p>© 2024 Terra. Rooted in Nature.</p>
          <p style={{fontSize:'0.8rem', color:'rgba(245,240,232,0.25)'}}>Made with 🌿 for mindful teams</p>
        </div>
      </div>
    </footer>
  );
}
