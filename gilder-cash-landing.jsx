import React, { useState, useEffect, useRef } from 'react';

const FloatingOrbs = () => {
  const orbs = [
    { size: 420, x: '10%', y: '5%', delay: 0, duration: 18 },
    { size: 320, x: '70%', y: '15%', delay: 3, duration: 22 },
    { size: 260, x: '50%', y: '60%', delay: 6, duration: 16 },
    { size: 200, x: '20%', y: '75%', delay: 2, duration: 25 },
    { size: 180, x: '85%', y: '70%', delay: 8, duration: 20 },
  ];
  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
      <style>{`
        @keyframes floatOrb {
          0%, 100% { transform: translateY(0px) scale(1); }
          33% { transform: translateY(-30px) scale(1.05); }
          66% { transform: translateY(15px) scale(0.97); }
        }
      `}</style>
      {orbs.map((orb, i) => (
        <div key={i} style={{
          position: 'absolute', left: orb.x, top: orb.y,
          width: orb.size, height: orb.size, borderRadius: '50%',
          background: 'radial-gradient(circle at 30% 30%, rgba(59,130,246,0.07), rgba(99,102,241,0.04) 60%, transparent)',
          filter: 'blur(40px)',
          animation: `floatOrb ${orb.duration}s ${orb.delay}s ease-in-out infinite`,
        }} />
      ))}
    </div>
  );
};

const Logo = ({ size = 44 }) => (
  <svg width={size} height={size} viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#60a5fa" />
        <stop offset="100%" stopColor="#2563eb" />
      </linearGradient>
    </defs>
    <rect width="44" height="44" rx="11" fill="url(#logoGrad)" />
    <text x="50%" y="59%" dominantBaseline="middle" textAnchor="middle" fill="white" fontSize="23" fontWeight="800" fontFamily="Roboto, sans-serif">G</text>
  </svg>
);

const GlassCard = ({ children, style = {}, hover = true }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div onMouseEnter={() => hover && setHovered(true)} onMouseLeave={() => hover && setHovered(false)}
      style={{
        background: 'rgba(255,255,255,0.72)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
        border: hovered ? '1px solid rgba(59,130,246,0.35)' : '1px solid rgba(255,255,255,0.9)',
        borderRadius: 20,
        boxShadow: hovered ? '0 20px 60px rgba(37,99,235,0.12)' : '0 4px 24px rgba(0,0,0,0.06)',
        transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)', ...style,
      }}>
      {children}
    </div>
  );
};

const Counter = ({ target, suffix = '', prefix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const start = performance.now();
        const step = (now) => {
          const progress = Math.min((now - start) / 2000, 1);
          const ease = 1 - Math.pow(1 - progress, 3);
          setCount(Math.floor(ease * target));
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);
  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>;
};

const ShimmerButton = ({ children, href, style = {}, outline = false }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <a href={href || '#'} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 8, padding: '13px 28px', borderRadius: 12,
        fontSize: 15, fontWeight: 600, textDecoration: 'none', cursor: 'pointer', transition: 'all 0.25s ease',
        transform: hovered ? 'translateY(-2px)' : 'translateY(0)',
        ...(outline ? {
          background: 'transparent', border: '1.5px solid rgba(37,99,235,0.4)', color: '#2563eb',
        } : {
          background: hovered ? 'linear-gradient(135deg,#1d4ed8,#2563eb)' : 'linear-gradient(135deg,#2563eb,#3b82f6)',
          border: '1.5px solid transparent', color: 'white',
          boxShadow: hovered ? '0 8px 30px rgba(37,99,235,0.4)' : '0 4px 16px rgba(37,99,235,0.25)',
        }), ...style,
      }}>
      {children}
    </a>
  );
};

const Header = ({ isScrolled }) => {
  const [activeHover, setActiveHover] = useState(null);
  const navItems = [{ label: 'Services', href: '#services' }, { label: 'Results', href: '#results' }, { label: 'Why Us', href: '#why-us' }, { label: 'Growth', href: '#growth' }];
  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 100, background: isScrolled ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.6)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', borderBottom: isScrolled ? '1px solid rgba(226,232,240,0.8)' : '1px solid transparent', boxShadow: isScrolled ? '0 4px 24px rgba(0,0,0,0.06)' : 'none', transition: 'all 0.4s ease' }}>
      <nav style={{ maxWidth: 1200, margin: '0 auto', padding: '0 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 72 }}>
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
          <Logo size={40} />
          <div>
            <div style={{ fontSize: 14, fontWeight: 800, color: '#0f172a', letterSpacing: '0.06em', lineHeight: 1.2 }}>GILDER CASH</div>
            <div style={{ fontSize: 10, fontWeight: 600, color: '#3b82f6', letterSpacing: '0.12em' }}>& ASSOCIATES · CPA</div>
          </div>
        </a>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {navItems.map(item => (
            <a key={item.label} href={item.href} onMouseEnter={() => setActiveHover(item.label)} onMouseLeave={() => setActiveHover(null)}
              style={{ padding: '8px 16px', borderRadius: 8, fontSize: 14, fontWeight: 500, color: activeHover === item.label ? '#2563eb' : '#475569', background: activeHover === item.label ? 'rgba(59,130,246,0.08)' : 'transparent', textDecoration: 'none', transition: 'all 0.2s ease' }}>
              {item.label}
            </a>
          ))}
          <ShimmerButton href="#contact" style={{ marginLeft: 8 }}>Get Started →</ShimmerButton>
        </div>
      </nav>
    </header>
  );
};

const Hero = () => {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setTimeout(() => setLoaded(true), 100); }, []);
  return (
    <section style={{ minHeight: '92vh', display: 'flex', alignItems: 'center', padding: '80px 28px', position: 'relative' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 72, alignItems: 'center' }}>
        <div style={{ opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(24px)', transition: 'all 0.8s cubic-bezier(0.4,0,0.2,1)' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '7px 16px', background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)', borderRadius: 100, marginBottom: 28 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} />
            <span style={{ fontSize: 12, fontWeight: 600, color: '#2563eb', letterSpacing: '0.05em' }}>Serving Santa Clarita Valley, CA</span>
          </div>
          <h1 style={{ fontSize: 60, fontWeight: 900, color: '#0f172a', lineHeight: 1.05, marginBottom: 24, letterSpacing: '-0.02em' }}>
            Your Finances,<br />
            <span style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Professionally</span><br />
            Protected.
          </h1>
          <p style={{ fontSize: 18, color: '#64748b', lineHeight: 1.8, marginBottom: 40, maxWidth: 500 }}>Expert accounting, tax strategy, and business consulting for Santa Clarita Valley businesses. We treat your finances like our own.</p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 56 }}>
            <ShimmerButton href="#contact">Schedule Free Consultation →</ShimmerButton>
            <ShimmerButton href="#services" outline>Explore Services</ShimmerButton>
          </div>
          <div style={{ display: 'flex', gap: 40 }}>
            {[{ value: 98, suffix: '%', label: 'Client Retention' }, { value: 25, suffix: '+', label: 'Years Experience' }, { value: 2, suffix: '.4M+', prefix: '$', label: 'Client Tax Savings' }].map((stat, i) => (
              <div key={i}>
                <div style={{ fontSize: 30, fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em' }}><Counter target={stat.value} suffix={stat.suffix} prefix={stat.prefix || ''} /></div>
                <div style={{ fontSize: 13, color: '#94a3b8', fontWeight: 500, marginTop: 2 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(32px)', transition: 'all 1s cubic-bezier(0.4,0,0.2,1) 0.2s' }}>
          <GlassCard style={{ padding: 28 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: 'linear-gradient(135deg,#eff6ff,#dbeafe)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>🔒</div>
              <div><div style={{ fontSize: 15, fontWeight: 700, color: '#0f172a' }}>Complete Confidentiality</div><div style={{ fontSize: 13, color: '#94a3b8' }}>Your data, protected always</div></div>
            </div>
            <div style={{ height: 4, background: '#f1f5f9', borderRadius: 4, overflow: 'hidden' }}>
              <div style={{ width: '98%', height: '100%', background: 'linear-gradient(90deg,#2563eb,#7c3aed)', borderRadius: 4 }} />
            </div>
            <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 6, textAlign: 'right' }}>98% client trust score</div>
          </GlassCard>
          <GlassCard style={{ padding: 28 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
              <div><div style={{ fontSize: 13, color: '#94a3b8', marginBottom: 4 }}>Average Tax Saved Per Client</div><div style={{ fontSize: 32, fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em' }}>$14,200</div></div>
              <div style={{ padding: '4px 10px', background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: 100, fontSize: 12, fontWeight: 600, color: '#16a34a' }}>↑ 23% vs prior year</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 52 }}>
              {[35,48,42,61,55,72,68,85,78,92,88,100].map((h, i) => (
                <div key={i} style={{ flex: 1, height: `${h}%`, background: i === 11 ? 'linear-gradient(180deg,#2563eb,#7c3aed)' : `rgba(37,99,235,${0.15 + i * 0.05})`, borderRadius: '3px 3px 0 0' }} />
              ))}
            </div>
            <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 8 }}>12-month client savings trend</div>
          </GlassCard>
          <GlassCard style={{ padding: 24 }}>
            <div style={{ display: 'flex', gap: 12 }}>
              {[{ icon: '📊', label: 'Audits' }, { icon: '📋', label: 'Bookkeeping' }, { icon: '💰', label: 'Tax Planning' }, { icon: '🚀', label: 'Consulting' }].map((item, i) => (
                <div key={i} style={{ flex: 1, textAlign: 'center', padding: '12px 8px', borderRadius: 12, background: 'rgba(241,245,249,0.8)' }}>
                  <div style={{ fontSize: 20, marginBottom: 4 }}>{item.icon}</div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: '#475569' }}>{item.label}</div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
};

const Results = () => {
  const clientData = [{ year: '2019', savings: 890 }, { year: '2020', savings: 1100 }, { year: '2021', savings: 1380 }, { year: '2022', savings: 1650 }, { year: '2023', savings: 2100 }, { year: '2024', savings: 2400 }];
  const maxSavings = 2400;
  const donutSegments = [{ label: 'Tax Planning', pct: 38, color: '#2563eb' }, { label: 'Bookkeeping', pct: 24, color: '#7c3aed' }, { label: 'Consulting', pct: 22, color: '#0ea5e9' }, { label: 'Audits', pct: 16, color: '#6366f1' }];
  return (
    <section id="results" style={{ padding: '100px 28px', position: 'relative' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#2563eb', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 12 }}>Track Record</div>
          <h2 style={{ fontSize: 44, fontWeight: 900, color: '#0f172a', letterSpacing: '-0.02em', marginBottom: 16 }}>Real Results for Real Clients</h2>
          <p style={{ fontSize: 17, color: '#64748b', maxWidth: 520, margin: '0 auto', lineHeight: 1.7 }}>Numbers don't lie. Here's what Gilder Cash & Associates has delivered for Santa Clarita businesses.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
          <GlassCard style={{ padding: 36 }} hover={false}>
            <div style={{ marginBottom: 28 }}>
              <div style={{ fontSize: 13, color: '#94a3b8', fontWeight: 600, marginBottom: 4 }}>Cumulative Client Tax Savings ($K)</div>
              <div style={{ fontSize: 28, fontWeight: 800, color: '#0f172a' }}>$2.4M+ Saved</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 160 }}>
              {clientData.map((d, i) => (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: '100%', height: `${(d.savings / maxSavings) * 140}px`, background: i === clientData.length - 1 ? 'linear-gradient(180deg,#2563eb,#7c3aed)' : 'linear-gradient(180deg,#bfdbfe,#93c5fd)', borderRadius: '6px 6px 0 0', position: 'relative' }}>
                    {i === clientData.length - 1 && <div style={{ position: 'absolute', top: -24, left: '50%', transform: 'translateX(-50%)', fontSize: 11, fontWeight: 700, color: '#2563eb', whiteSpace: 'nowrap' }}>${d.savings}K</div>}
                  </div>
                  <div style={{ fontSize: 11, color: '#94a3b8', fontWeight: 500 }}>{d.year}</div>
                </div>
              ))}
            </div>
          </GlassCard>
          <GlassCard style={{ padding: 36, display: 'flex', alignItems: 'center', gap: 36 }} hover={false}>
            <div style={{ position: 'relative', flexShrink: 0 }}>
              <svg width="160" height="160" viewBox="0 0 160 160">
                {(() => {
                  let offset = 0;
                  const r = 58, cx = 80, cy = 80, circ = 2 * Math.PI * r;
                  return donutSegments.map((seg, i) => {
                    const dash = (seg.pct / 100) * circ;
                    const gap = circ - dash;
                    const el = <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={seg.color} strokeWidth="22" strokeDasharray={`${dash} ${gap}`} strokeDashoffset={-offset} transform="rotate(-90 80 80)" />;
                    offset += dash;
                    return el;
                  });
                })()}
                <text x="80" y="74" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="800">100%</text>
                <text x="80" y="92" textAnchor="middle" fill="#94a3b8" fontSize="11">Client Mix</text>
              </svg>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, color: '#94a3b8', fontWeight: 600, marginBottom: 16 }}>Services Breakdown</div>
              {donutSegments.map((seg, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: seg.color }} />
                    <span style={{ fontSize: 14, color: '#475569', fontWeight: 500 }}>{seg.label}</span>
                  </div>
                  <span style={{ fontSize: 14, fontWeight: 700, color: '#0f172a' }}>{seg.pct}%</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          {[{ icon: '📈', value: 340, suffix: '+', label: 'Clients Served', sub: 'Santa Clarita Valley' }, { icon: '⏱️', value: 48, suffix: 'hr', label: 'Avg. Turnaround', sub: 'Tax filing response' }, { icon: '💼', value: 97, suffix: '%', label: 'On-Time Filing', sub: 'Zero penalty record' }, { icon: '⭐', value: 5, suffix: '.0', label: 'Client Rating', sub: 'Across all reviews' }].map((kpi, i) => (
            <GlassCard key={i} style={{ padding: 24, textAlign: 'center' }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{kpi.icon}</div>
              <div style={{ fontSize: 28, fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em' }}><Counter target={kpi.value} suffix={kpi.suffix} /></div>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#374151', marginTop: 4 }}>{kpi.label}</div>
              <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 2 }}>{kpi.sub}</div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    { icon: '🔍', title: 'Financial & Compliance Audits', desc: 'Rigorous, independent audits held to the highest standards — trusted by lenders, investors, and regulators alike.', items: ['Financial statement audits', 'Non-profit & public sector', 'Third-party compliance', 'QuickBooks-based systems'], accent: '#2563eb' },
    { icon: '📚', title: 'Accounting & Bookkeeping', desc: 'Full-charge bookkeeping with real-time visibility. We keep your books clean, current, and decision-ready.', items: ['General ledger maintenance', 'Bank reconciliation', 'Receivables & payables', 'Historical catch-up'], accent: '#7c3aed' },
    { icon: '💰', title: 'Tax Preparation & Planning', desc: 'Proactive strategy to minimize what you owe — not just filing what happened, but planning what comes next.', items: ['Individual & business returns', 'Strategic tax planning', 'Deadline monitoring', 'Penalty prevention'], accent: '#0ea5e9' },
    { icon: '🚀', title: 'Business Consulting', desc: 'From startup to scale — smarter financial decisions at every inflection point of your business journey.', items: ['Growth strategy', 'Business structure', 'Financial analysis', 'Startup & pivot guidance'], accent: '#6366f1' },
  ];
  return (
    <section id="services" style={{ padding: '100px 28px', position: 'relative' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#2563eb', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 12 }}>What We Do</div>
          <h2 style={{ fontSize: 44, fontWeight: 900, color: '#0f172a', letterSpacing: '-0.02em', marginBottom: 16 }}>Comprehensive Financial Services</h2>
          <p style={{ fontSize: 17, color: '#64748b', maxWidth: 520, margin: '0 auto', lineHeight: 1.7 }}>Everything your Santa Clarita business needs — from day-to-day bookkeeping to long-term financial architecture.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {services.map((s, i) => (
            <GlassCard key={i} style={{ padding: 36 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 20 }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: `${s.accent}14`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, flexShrink: 0 }}>{s.icon}</div>
                <div><h3 style={{ fontSize: 18, fontWeight: 700, color: '#0f172a', marginBottom: 8 }}>{s.title}</h3><p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.7 }}>{s.desc}</p></div>
              </div>
              <div style={{ borderTop: '1px solid rgba(226,232,240,0.6)', paddingTop: 20, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {s.items.map((item, j) => (
                  <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 18, height: 18, borderRadius: '50%', background: `${s.accent}14`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><span style={{ fontSize: 10, color: s.accent, fontWeight: 700 }}>✓</span></div>
                    <span style={{ fontSize: 13, color: '#475569' }}>{item}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyUs = () => (
  <section id="why-us" style={{ padding: '100px 28px', position: 'relative' }}>
    <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '0.9fr 1.1fr', gap: 80, alignItems: 'center' }}>
      <div>
        <div style={{ fontSize: 12, fontWeight: 700, color: '#2563eb', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 12 }}>Our Promise</div>
        <h2 style={{ fontSize: 44, fontWeight: 900, color: '#0f172a', letterSpacing: '-0.02em', marginBottom: 24, lineHeight: 1.1 }}>You'll Always Know Who's Handling Your Finances</h2>
        <p style={{ fontSize: 17, color: '#64748b', lineHeight: 1.8, marginBottom: 24 }}>We started Gilder Cash & Associates with one principle: provide the highest level of personalized service possible. You will always work directly with experienced professionals who know your name, your business, and your goals.</p>
        <p style={{ fontSize: 17, color: '#64748b', lineHeight: 1.8 }}>No junior accountants. No outsourcing. No surprises. Just the trusted expertise your business deserves.</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {[{ icon: '👤', title: 'Direct Access', desc: 'Work with your accountant directly — always.' }, { icon: '📍', title: 'Local Roots', desc: 'Deep Santa Clarita Valley expertise & network.' }, { icon: '🔒', title: 'Full Privacy', desc: 'Your financial affairs, completely confidential.' }, { icon: '📈', title: 'Tax-Forward', desc: 'Proactive planning, not just reactive filing.' }, { icon: '⚡', title: 'All-in-One', desc: 'Audits, taxes, payroll, consulting — one firm.' }, { icon: '🎯', title: 'Growth Focus', desc: 'We help you build wealth, not just track it.' }].map((item, i) => (
          <GlassCard key={i} style={{ padding: 22 }}>
            <div style={{ fontSize: 26, marginBottom: 10 }}>{item.icon}</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#0f172a', marginBottom: 6 }}>{item.title}</div>
            <div style={{ fontSize: 13, color: '#64748b', lineHeight: 1.6 }}>{item.desc}</div>
          </GlassCard>
        ))}
      </div>
    </div>
  </section>
);

const Growth = () => (
  <section id="growth" style={{ padding: '100px 28px', position: 'relative' }}>
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: 64 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: '#2563eb', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 12 }}>Your Future</div>
        <h2 style={{ fontSize: 44, fontWeight: 900, color: '#0f172a', letterSpacing: '-0.02em', marginBottom: 16 }}>The Right Foundation Changes Everything</h2>
        <p style={{ fontSize: 17, color: '#64748b', maxWidth: 560, margin: '0 auto', lineHeight: 1.7 }}>Whether you're starting, pivoting, or scaling — the financial decisions you make today determine your ceiling tomorrow.</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
        {[{ step: '01', title: 'Separate Business & Personal', desc: 'Protect your personal assets and simplify your tax picture from day one.', icon: '🏛️' }, { step: '02', title: 'Structure for Tax Efficiency', desc: 'The right entity structure today saves tens of thousands as you grow.', icon: '⚖️' }, { step: '03', title: 'Build Investor-Ready Books', desc: 'Clean financials open doors to loans, credit lines, and investors.', icon: '📊' }, { step: '04', title: 'Plan for Profit First', desc: 'Implement systems to separate profit, taxes, and operating capital.', icon: '💎' }].map((item, i) => (
          <GlassCard key={i} style={{ padding: 28 }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: '#cbd5e1', letterSpacing: '0.1em', marginBottom: 16 }}>{item.step}</div>
            <div style={{ fontSize: 32, marginBottom: 16 }}>{item.icon}</div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: '#0f172a', marginBottom: 10, lineHeight: 1.3 }}>{item.title}</h3>
            <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.7 }}>{item.desc}</p>
          </GlassCard>
        ))}
      </div>
    </div>
  </section>
);

const Testimonials = () => (
  <section style={{ padding: '80px 28px', position: 'relative' }}>
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: 48 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: '#2563eb', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 12 }}>Client Stories</div>
        <h2 style={{ fontSize: 36, fontWeight: 900, color: '#0f172a', letterSpacing: '-0.02em' }}>What Our Clients Say</h2>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
        {[{ quote: 'Gilder Cash saved us over $18,000 in taxes last year alone. More importantly, they helped us restructure so we\'re protected as we scale.', name: 'M. Rivera', role: 'Owner, Valencia Logistics', stars: 5 }, { quote: 'I finally feel like someone actually knows my business. They caught errors our previous bookkeeper missed for years and got us fully compliant.', name: 'T. Nakamura', role: 'Principal, SCV Design Studio', stars: 5 }, { quote: 'When I was starting my business, they guided every decision — from entity type to payroll setup. Could not have launched without them.', name: 'D. Okafor', role: 'Founder, Canyon Country Consulting', stars: 5 }].map((t, i) => (
          <GlassCard key={i} style={{ padding: 28 }}>
            <div style={{ display: 'flex', gap: 2, marginBottom: 16 }}>{Array(t.stars).fill(0).map((_, j) => <span key={j} style={{ color: '#fbbf24', fontSize: 16 }}>★</span>)}</div>
            <p style={{ fontSize: 15, color: '#374151', lineHeight: 1.7, marginBottom: 20, fontStyle: 'italic' }}>"{t.quote}"</p>
            <div><div style={{ fontSize: 14, fontWeight: 700, color: '#0f172a' }}>{t.name}</div><div style={{ fontSize: 12, color: '#94a3b8' }}>{t.role}</div></div>
          </GlassCard>
        ))}
      </div>
    </div>
  </section>
);

const CTA = () => (
  <section style={{ padding: '80px 28px', position: 'relative' }}>
    <div style={{ maxWidth: 900, margin: '0 auto' }}>
      <div style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 50%, #7c3aed 100%)', borderRadius: 28, padding: '72px 56px', textAlign: 'center', position: 'relative', overflow: 'hidden', boxShadow: '0 32px 80px rgba(37,99,235,0.3)' }}>
        <div style={{ position: 'absolute', top: -60, right: -60, width: 240, height: 240, borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
        <div style={{ position: 'absolute', bottom: -40, left: -40, width: 180, height: 180, borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
        <div style={{ position: 'relative' }}>
          <h2 style={{ fontSize: 44, fontWeight: 900, color: 'white', letterSpacing: '-0.02em', marginBottom: 16, lineHeight: 1.1 }}>Ready to Take Control?</h2>
          <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.75)', marginBottom: 40, lineHeight: 1.7, maxWidth: 520, margin: '0 auto 40px' }}>Schedule a free consultation and see how Gilder Cash & Associates helps Santa Clarita businesses grow smarter, save more, and stress less.</p>
          <a href="mailto:swatson@gildercash.com" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '15px 36px', background: 'white', color: '#2563eb', borderRadius: 12, fontSize: 16, fontWeight: 700, textDecoration: 'none', boxShadow: '0 8px 32px rgba(0,0,0,0.2)' }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
            Schedule Free Consultation →
          </a>
          <div style={{ marginTop: 24, fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>No obligation · Respond within 24 hours · swatson@gildercash.com</div>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer id="contact" style={{ background: '#080d1a', borderTop: '1px solid #1e293b', padding: '64px 28px 32px' }}>
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48, marginBottom: 48 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <Logo size={38} />
            <div><div style={{ fontSize: 13, fontWeight: 800, color: 'white', letterSpacing: '0.06em' }}>GILDER CASH & ASSOCIATES</div><div style={{ fontSize: 11, color: '#3b82f6', letterSpacing: '0.1em' }}>Certified Public Accountants</div></div>
          </div>
          <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.8, maxWidth: 280 }}>Professional CPA services for Santa Clarita Valley businesses. Audits, accounting, taxes, payroll, and consulting.</p>
        </div>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#64748b', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16 }}>Services</div>
          {['Audits', 'Accounting', 'Tax Planning', 'Bookkeeping', 'Payroll', 'Consulting'].map((item, i) => (
            <a key={i} href="#services" style={{ display: 'block', fontSize: 14, color: '#475569', textDecoration: 'none', marginBottom: 10 }}
              onMouseEnter={e => e.target.style.color = '#60a5fa'} onMouseLeave={e => e.target.style.color = '#475569'}>{item}</a>
          ))}
        </div>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#64748b', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16 }}>Company</div>
          {[['Why Us', '#why-us'], ['Results', '#results'], ['Growth', '#growth'], ['Contact', '#contact']].map(([label, href], i) => (
            <a key={i} href={href} style={{ display: 'block', fontSize: 14, color: '#475569', textDecoration: 'none', marginBottom: 10 }}
              onMouseEnter={e => e.target.style.color = '#60a5fa'} onMouseLeave={e => e.target.style.color = '#475569'}>{label}</a>
          ))}
        </div>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#64748b', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16 }}>Contact</div>
          <a href="mailto:swatson@gildercash.com" style={{ fontSize: 14, color: '#3b82f6', textDecoration: 'none', display: 'block', marginBottom: 16 }}>swatson@gildercash.com</a>
          <p style={{ fontSize: 13, color: '#334155', lineHeight: 1.7 }}>Santa Clarita Valley · Valencia · Stevenson Ranch · Canyon Country</p>
        </div>
      </div>
      <div style={{ borderTop: '1px solid #1e293b', paddingTop: 24, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <p style={{ fontSize: 13, color: '#334155' }}>© 2024 Gilder Cash & Associates. All rights reserved.</p>
        <p style={{ fontSize: 13, color: '#1e293b' }}>Santa Clarita Valley, California · Licensed CPA Firm</p>
      </div>
    </div>
  </footer>
);

export default function GilderCashLanding() {
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);
  return (
    <div style={{ minHeight: '100vh', fontFamily: 'Roboto, sans-serif', background: '#f8fafc', position: 'relative' }}>
      <FloatingOrbs />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Header isScrolled={isScrolled} />
        <Hero />
        <Results />
        <Services />
        <WhyUs />
        <Growth />
        <Testimonials />
        <CTA />
        <Footer />
      </div>
    </div>
  );
}
