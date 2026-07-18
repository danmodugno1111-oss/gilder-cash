import React, { useState, useEffect } from 'react';

const ModernLogo = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="lg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#3b82f6" />
        <stop offset="100%" stopColor="#1d4ed8" />
      </linearGradient>
    </defs>
    <rect width="44" height="44" rx="10" fill="url(#lg)" />
    <text x="50%" y="58%" dominantBaseline="middle" textAnchor="middle" fill="white" fontSize="22" fontWeight="700" fontFamily="Roboto, sans-serif">G</text>
  </svg>
);

const Header = ({ isScrolled }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navItems = [
    { label: 'Services', href: '#services' },
    { label: 'Why Us', href: '#why-us' },
    { label: 'Growth', href: '#growth' },
    { label: 'Contact', href: '#contact' },
  ];
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: isScrolled ? 'white' : 'rgba(255,255,255,0.85)',
      backdropFilter: 'blur(12px)',
      boxShadow: isScrolled ? '0 2px 20px rgba(0,0,0,0.08)' : 'none',
      borderBottom: isScrolled ? '1px solid #f1f5f9' : 'none',
      transition: 'all 0.3s ease',
    }}>
      <nav style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 72 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <ModernLogo />
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#0f172a', letterSpacing: '0.05em' }}>GILDER CASH</div>
            <div style={{ fontSize: 11, fontWeight: 500, color: '#3b82f6', letterSpacing: '0.08em' }}>& ASSOCIATES CPA</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }} className="desktop-nav">
          {navItems.map(item => (
            <a key={item.label} href={item.href} style={{ fontSize: 14, fontWeight: 500, color: '#374151', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = '#3b82f6'}
              onMouseLeave={e => e.target.style.color = '#374151'}>
              {item.label}
            </a>
          ))}
          <a href="#contact" style={{
            padding: '10px 22px', background: '#2563eb', color: 'white', borderRadius: 8,
            fontSize: 14, fontWeight: 600, textDecoration: 'none', transition: 'background 0.2s',
          }}
            onMouseEnter={e => e.target.style.background = '#1d4ed8'}
            onMouseLeave={e => e.target.style.background = '#2563eb'}>
            Get Started
          </a>
        </div>
      </nav>
    </header>
  );
};

const Hero = () => (
  <section style={{ background: 'linear-gradient(135deg, #eff6ff 0%, #ffffff 50%, #f8fafc 100%)', padding: '100px 24px', position: 'relative', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', top: -100, right: -100, width: 500, height: 500, background: '#dbeafe', borderRadius: '50%', filter: 'blur(80px)', opacity: 0.4 }} />
    <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
      <div>
        <div style={{ display: 'inline-block', padding: '8px 16px', background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 100, marginBottom: 24 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: '#2563eb' }}>Trusted CPA Firm — Santa Clarita Valley, CA</span>
        </div>
        <h1 style={{ fontSize: 52, fontWeight: 900, color: '#0f172a', lineHeight: 1.1, marginBottom: 24 }}>
          Your Finances,<br />
          <span style={{ color: '#2563eb' }}>Professionally</span><br />
          Protected.
        </h1>
        <p style={{ fontSize: 19, color: '#475569', lineHeight: 1.7, marginBottom: 36, maxWidth: 480 }}>
          Expert accounting, tax strategy, and business consulting for Santa Clarita businesses. We treat your business like our own — because your success is our reputation.
        </p>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <a href="#contact" style={{ padding: '14px 32px', background: '#2563eb', color: 'white', borderRadius: 10, fontSize: 16, fontWeight: 700, textDecoration: 'none', boxShadow: '0 4px 24px rgba(37,99,235,0.3)' }}>
            Schedule Consultation
          </a>
          <a href="#services" style={{ padding: '14px 32px', border: '2px solid #e2e8f0', color: '#374151', borderRadius: 10, fontSize: 16, fontWeight: 600, textDecoration: 'none' }}>
            View Services
          </a>
        </div>
      </div>
      <div style={{ background: 'linear-gradient(135deg, #1e3a8a, #2563eb)', borderRadius: 24, padding: 48, minHeight: 380, display: 'flex', flexDirection: 'column', justifyContent: 'center', boxShadow: '0 24px 60px rgba(37,99,235,0.25)' }}>
        <div style={{ color: 'white' }}>
          {[
            { icon: '🔒', text: 'Your financials handled with complete confidentiality' },
            { icon: '📊', text: 'QuickBooks-based systems built for your business' },
            { icon: '💼', text: 'From startup to scale — we guide every step' },
            { icon: '✅', text: 'Local expertise. Personal service. Real results.' },
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: i < 3 ? 28 : 0 }}>
              <span style={{ fontSize: 24 }}>{item.icon}</span>
              <p style={{ fontSize: 15, color: '#bfdbfe', lineHeight: 1.6 }}>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const TrustBar = () => (
  <section style={{ background: '#0f172a', padding: '28px 24px' }}>
    <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'center', gap: 60, flexWrap: 'wrap' }}>
      {['Audits & Accounting', 'Tax Planning', 'Bookkeeping', 'Payroll Services', 'Business Consulting'].map((item, i) => (
        <span key={i} style={{ fontSize: 13, fontWeight: 600, color: '#94a3b8', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{item}</span>
      ))}
    </div>
  </section>
);

const WhyUs = () => (
  <section id="why-us" style={{ padding: '100px 24px', background: 'white' }}>
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: 64 }}>
        <h2 style={{ fontSize: 42, fontWeight: 800, color: '#0f172a', marginBottom: 16 }}>Built on Trust. Driven by Results.</h2>
        <p style={{ fontSize: 18, color: '#64748b', maxWidth: 560, margin: '0 auto' }}>
          We started this firm with one principle: provide the highest level of personalized service possible. You will always know who is handling your finances.
        </p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
        {[
          { icon: '👤', title: 'You Know Who We Are', desc: 'You work directly with experienced professionals — never an unknown junior accountant. We know your name and your business.' },
          { icon: '📍', title: 'Santa Clarita Local', desc: 'We understand the local business landscape, community needs, and California tax environment that affects your bottom line.' },
          { icon: '🔒', title: 'Complete Confidentiality', desc: 'Your private financial affairs are handled with the highest standards of independence, integrity, and discretion.' },
          { icon: '📈', title: 'Proactive Tax Strategy', desc: 'We continuously monitor tax law changes to minimize your current and future liabilities before they become costly surprises.' },
          { icon: '💡', title: 'Business Growth Focus', desc: 'Whether starting, pivoting, or scaling — we help you build a financial foundation that supports long-term, sustainable growth.' },
          { icon: '⚡', title: 'All Under One Roof', desc: 'Audits, bookkeeping, payroll, taxes, consulting — fully integrated services that work together seamlessly for your business.' },
        ].map((item, i) => (
          <div key={i} style={{ background: '#f8fafc', borderRadius: 16, padding: 32, border: '1px solid #e2e8f0', transition: 'all 0.2s' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#3b82f6'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(59,130,246,0.1)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.boxShadow = 'none'; }}>
            <div style={{ fontSize: 36, marginBottom: 16 }}>{item.icon}</div>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: '#0f172a', marginBottom: 10 }}>{item.title}</h3>
            <p style={{ fontSize: 15, color: '#64748b', lineHeight: 1.7 }}>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Services = () => (
  <section id="services" style={{ padding: '100px 24px', background: 'linear-gradient(135deg, #f8fafc, #eff6ff)' }}>
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: 64 }}>
        <h2 style={{ fontSize: 42, fontWeight: 800, color: '#0f172a', marginBottom: 16 }}>Comprehensive Financial Services</h2>
        <p style={{ fontSize: 18, color: '#64748b', maxWidth: 520, margin: '0 auto' }}>Everything your Santa Clarita business needs — from day-to-day bookkeeping to long-term financial strategy.</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        {[
          { title: 'Financial & Compliance Audits', items: ['Financial statement audits', 'Private corporation audits', 'Non-profit organization audits', 'Third-party compliance reporting'] },
          { title: 'Accounting & Bookkeeping', items: ['Full-charge bookkeeping', 'QuickBooks setup & maintenance', 'Bank reconciliation', 'Receivables & payables tracking'] },
          { title: 'Tax Preparation & Planning', items: ['Individual & business tax returns', 'Strategic tax planning', 'Deadline compliance monitoring', 'Minimize interest & penalties'] },
          { title: 'Business Consulting', items: ['Growth strategy & planning', 'Business structure optimization', 'Financial analysis & reporting', 'Startup & pivot consulting'] },
        ].map((service, i) => (
          <div key={i} style={{ background: 'white', borderRadius: 16, padding: 36, border: '1px solid #e2e8f0', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
            <h3 style={{ fontSize: 20, fontWeight: 700, color: '#0f172a', marginBottom: 20, paddingBottom: 16, borderBottom: '2px solid #eff6ff' }}>{service.title}</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {service.items.map((item, j) => (
                <li key={j} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: j < service.items.length - 1 ? 14 : 0 }}>
                  <span style={{ width: 20, height: 20, background: '#eff6ff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, color: '#2563eb', fontWeight: 700, flexShrink: 0 }}>✓</span>
                  <span style={{ fontSize: 15, color: '#475569' }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Growth = () => (
  <section id="growth" style={{ padding: '100px 24px', background: 'white' }}>
    <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
      <div>
        <h2 style={{ fontSize: 42, fontWeight: 800, color: '#0f172a', marginBottom: 20, lineHeight: 1.15 }}>
          The Right Financial Foundation Changes Everything
        </h2>
        <p style={{ fontSize: 17, color: '#64748b', lineHeight: 1.8, marginBottom: 40 }}>
          Whether you're launching your first business, pivoting into a new market, or scaling fast — the financial decisions you make right now will determine your ceiling. We help you get them right from day one.
        </p>
        {[
          { title: 'Separate Business from Personal', desc: 'Critical for protecting your personal assets, reducing liability, and simplifying your tax picture as revenue grows.' },
          { title: 'Structure for Tax Efficiency', desc: 'The right business structure today can save tens of thousands annually as your income scales.' },
          { title: 'Build Financing-Ready Books', desc: 'Clean, organized financials are essential when you need a business loan, line of credit, or investor capital.' },
          { title: 'Plan for Profit First', desc: 'We implement systems to separate profit, taxes, and operating capital — so money is always where you need it.' },
        ].map((item, i) => (
          <div key={i} style={{ borderLeft: '3px solid #2563eb', paddingLeft: 20, marginBottom: i < 3 ? 28 : 0 }}>
            <h4 style={{ fontSize: 16, fontWeight: 700, color: '#0f172a', marginBottom: 6 }}>{item.title}</h4>
            <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.7 }}>{item.desc}</p>
          </div>
        ))}
      </div>
      <div style={{ background: 'linear-gradient(135deg, #eff6ff, #dbeafe)', borderRadius: 24, padding: 56, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 420 }}>
        <div style={{ fontSize: 72, marginBottom: 24 }}>📊</div>
        <h3 style={{ fontSize: 24, fontWeight: 800, color: '#1e3a8a', textAlign: 'center', marginBottom: 12 }}>From Startup to Scale</h3>
        <p style={{ fontSize: 15, color: '#3b82f6', textAlign: 'center', lineHeight: 1.7 }}>We're with you at every stage of your business journey — building the financial infrastructure that lets you grow with confidence.</p>
      </div>
    </div>
  </section>
);

const CTA = () => (
  <section style={{ background: 'linear-gradient(135deg, #1e3a8a, #2563eb)', padding: '100px 24px', textAlign: 'center' }}>
    <div style={{ maxWidth: 700, margin: '0 auto' }}>
      <h2 style={{ fontSize: 44, fontWeight: 900, color: 'white', marginBottom: 20, lineHeight: 1.15 }}>
        Ready to Take Control of Your Business Finances?
      </h2>
      <p style={{ fontSize: 18, color: '#bfdbfe', marginBottom: 40, lineHeight: 1.7 }}>
        Schedule a consultation with Gilder Cash & Associates and discover how we help Santa Clarita businesses grow smarter, save more, and stress less.
      </p>
      <a href="mailto:swatson@gildercash.com" style={{
        display: 'inline-block', padding: '16px 40px', background: 'white', color: '#2563eb',
        borderRadius: 12, fontSize: 17, fontWeight: 700, textDecoration: 'none',
        boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
      }}>
        Schedule Your Free Consultation
      </a>
    </div>
  </section>
);

const Footer = () => (
  <footer id="contact" style={{ background: '#0a0f1e', color: '#94a3b8', padding: '72px 24px 32px' }}>
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48, marginBottom: 56 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <ModernLogo />
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'white' }}>GILDER CASH & ASSOCIATES</div>
              <div style={{ fontSize: 12, color: '#3b82f6' }}>Certified Public Accountants</div>
            </div>
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.8, color: '#64748b', maxWidth: 280 }}>
            Professional CPA services for Santa Clarita Valley businesses. Audits, accounting, taxes, payroll, and consulting — all under one roof.
          </p>
        </div>
        <div>
          <h4 style={{ fontSize: 13, fontWeight: 700, color: 'white', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 20 }}>Services</h4>
          {['Audits', 'Accounting', 'Tax Planning', 'Bookkeeping', 'Payroll', 'Consulting'].map((item, i) => (
            <a key={i} href="#services" style={{ display: 'block', fontSize: 14, color: '#64748b', textDecoration: 'none', marginBottom: 10 }}>{item}</a>
          ))}
        </div>
        <div>
          <h4 style={{ fontSize: 13, fontWeight: 700, color: 'white', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 20 }}>Company</h4>
          {[['About Us', '#why-us'], ['Services', '#services'], ['Growth Strategy', '#growth'], ['Contact', '#contact']].map(([label, href], i) => (
            <a key={i} href={href} style={{ display: 'block', fontSize: 14, color: '#64748b', textDecoration: 'none', marginBottom: 10 }}>{label}</a>
          ))}
        </div>
        <div>
          <h4 style={{ fontSize: 13, fontWeight: 700, color: 'white', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 20 }}>Contact</h4>
          <a href="mailto:swatson@gildercash.com" style={{ fontSize: 14, color: '#3b82f6', textDecoration: 'none', display: 'block', marginBottom: 12 }}>swatson@gildercash.com</a>
          <p style={{ fontSize: 13, color: '#475569', lineHeight: 1.7 }}>Serving Santa Clarita Valley, Valencia, Stevenson Ranch & surrounding areas</p>
        </div>
      </div>
      <div style={{ borderTop: '1px solid #1e293b', paddingTop: 28, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <p style={{ fontSize: 13, color: '#475569' }}>© 2024 Gilder Cash & Associates. All rights reserved.</p>
        <p style={{ fontSize: 13, color: '#334155' }}>Santa Clarita Valley, California · CPA Firm</p>
      </div>
    </div>
  </footer>
);

export default function GilderCashLanding() {
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return (
    <div style={{ minHeight: '100vh', fontFamily: 'Roboto, sans-serif' }}>
      <Header isScrolled={isScrolled} />
      <Hero />
      <TrustBar />
      <WhyUs />
      <Services />
      <Growth />
      <CTA />
      <Footer />
    </div>
  );
}
