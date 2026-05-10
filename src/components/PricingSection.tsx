'use client';
import { useState } from 'react';
import ScrollReveal from './ScrollReveal';

const PLANS = [
  {
    name: 'Starter',
    desc: 'For individuals planting their first seeds.',
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: ['Basic project templates', 'Up to 3 active projects', 'Community support', '1 GB storage', 'Basic analytics'],
    cta: 'Get Started Free',
    featured: false,
  },
  {
    name: 'Pro',
    desc: 'For growing teams needing stronger roots.',
    monthlyPrice: 29,
    yearlyPrice: 23,
    features: ['Everything in Starter, plus:', 'Unlimited active projects', 'Advanced analytics dashboard', 'Priority email support', 'Custom integrations', '50 GB storage'],
    cta: 'Start Pro Trial',
    featured: true,
  },
  {
    name: 'Enterprise',
    desc: 'For sprawling organizations needing a canopy.',
    monthlyPrice: null,
    yearlyPrice: null,
    features: ['Everything in Pro, plus:', 'Dedicated account manager', 'SSO & advanced security', 'SLA uptime guarantee', 'Custom contracts', 'Unlimited storage'],
    cta: 'Contact Sales',
    featured: false,
  },
];

const FAQS = [
  { q: 'Can I switch plans later?', a: 'Absolutely. You can upgrade or downgrade your plan at any time from your account settings. Prorated charges will apply automatically.' },
  { q: 'What payment methods do you accept?', a: 'We accept all major credit cards (Visa, Mastercard, Amex), PayPal, and bank transfers for Enterprise plans. All payments are processed securely.' },
  { q: 'Is there a discount for non-profits?', a: 'Yes! We offer a 40% discount for verified non-profit organizations. Please contact our team with your 501(c)(3) documentation to get started.' },
  { q: 'How does the 14-day trial work?', a: 'You get full Pro access for 14 days — no credit card required. At the end of the trial you can choose to subscribe or continue on the free Starter plan.' },
];

export default function PricingSection() {
  const [annual, setAnnual] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section id="pricing">
      <div className="container">
        <ScrollReveal>
          <div className="section-label"><span className="dot"/>Pricing</div>
          <h2 className="section-title">Rooted in Value,<br/>Growing with You.</h2>
          <p className="section-subtitle">
            Transparent pricing designed to nurture your workflow. Choose the plan that best fits your ecosystem — no hidden thorns.
          </p>
        </ScrollReveal>

        {/* Toggle */}
        <ScrollReveal delay={1}>
          <div className="pricing-toggle">
            <span>Monthly</span>
            <div className={`toggle-track${annual ? ' active' : ''}`} onClick={() => setAnnual(a => !a)} role="switch" aria-checked={annual} tabIndex={0} onKeyDown={e => e.key === 'Enter' && setAnnual(a => !a)}>
              <div className="toggle-thumb"/>
            </div>
            <span>Annual</span>
            <span className="badge-save">Save 20%</span>
          </div>
        </ScrollReveal>

        <div className="pricing-grid">
          {PLANS.map((plan, i) => (
            <ScrollReveal key={plan.name} delay={(i + 1) as 1|2|3}>
              <div className={`pricing-card${plan.featured ? ' featured' : ''}`}>
                {plan.featured && <span className="popular-badge">Most Popular</span>}
                <p className="plan-name">{plan.name}</p>
                <p className="plan-desc">{plan.desc}</p>
                {plan.monthlyPrice !== null ? (
                  <div className="plan-price">
                    <span className="price-amount">${annual ? plan.yearlyPrice : plan.monthlyPrice}</span>
                    <span className="price-period">/mo{annual ? ', billed annually' : ''}</span>
                  </div>
                ) : (
                  <p className="price-contact">Custom</p>
                )}
                <ul className="plan-features">
                  {plan.features.map(f => <li key={f}>{f}</li>)}
                </ul>
                <button className={`plan-btn ${plan.featured ? 'plan-btn-solid' : 'plan-btn-outline'}`}>
                  {plan.cta}
                </button>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* FAQ */}
        <ScrollReveal>
          <div className="faq-section">
            <h3 className="faq-title">Frequently Asked Questions</h3>
            <p className="faq-subtitle">Have questions? We're here to help you get rooted.</p>
            <div className="faq-list">
              {FAQS.map((faq, i) => (
                <div key={i} className={`faq-item${openFaq === i ? ' open' : ''}`}>
                  <button className="faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    <span>{faq.q}</span>
                    <span className="faq-arrow">▾</span>
                  </button>
                  <div className="faq-a">
                    <p>{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
