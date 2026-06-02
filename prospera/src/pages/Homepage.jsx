import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import StatusPill from '../components/StatusPill';

const mockLeads = [
  { company: 'Studio Noor', contact: 'Noor van Dijk', status: 'Interested' },
  { company: 'Agency Helder', contact: 'Tom Helder', status: 'Meeting' },
  { company: 'Groei Marketing', contact: 'Lisa de Groot', status: 'Replied' },
  { company: 'Pixel Co', contact: 'Bas Jansen', status: 'Sent' },
  { company: 'Vastgoed Noord', contact: 'Erik Smit', status: 'New' },
];

function DashboardMockup() {
  return (
    <div className="animate-float" style={{
      maxWidth: 720, width: '100%', borderRadius: 16,
      boxShadow: '0 24px 80px rgba(99,102,241,0.18), 0 4px 24px rgba(0,0,0,0.08)',
      border: '1px solid #e8eaed', overflow: 'hidden', background: '#fff',
    }}>
      <div style={{ background: '#f8f9fb', padding: '12px 16px', borderBottom: '1px solid #e8eaed', display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ef4444' }} />
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#f59e0b' }} />
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#10b981' }} />
        <div style={{ flex: 1, textAlign: 'center', fontSize: 11, color: '#6b7280' }}>Prospera Dashboard</div>
      </div>
      <div style={{ padding: 20 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginBottom: 20 }}>
          {[
            { label: '284 Leads', color: '#6366f1', bg: '#eef2ff' },
            { label: '38 Gereageerd', color: '#059669', bg: '#ecfdf5' },
            { label: '6 Meetings', color: '#7c3aed', bg: '#f5f3ff' },
          ].map(({ label, color, bg }) => (
            <div key={label} style={{ background: bg, borderRadius: 10, padding: '10px 14px', textAlign: 'center' }}>
              <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 15, color }}>{label}</div>
            </div>
          ))}
        </div>
        <div style={{ border: '1px solid #e8eaed', borderRadius: 10, overflow: 'hidden' }}>
          <div style={{ background: '#f8f9fb', padding: '8px 14px', display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: 12, borderBottom: '1px solid #e8eaed' }}>
            <span style={{ fontSize: 10, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Bedrijf</span>
            <span style={{ fontSize: 10, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Contact</span>
            <span style={{ fontSize: 10, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Status</span>
          </div>
          {mockLeads.map((lead, i) => (
            <div key={i} style={{ padding: '10px 14px', display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: 12, alignItems: 'center', borderBottom: i < mockLeads.length - 1 ? '1px solid #f3f4f6' : 'none' }}>
              <span style={{ fontSize: 12, fontWeight: 500 }}>{lead.company}</span>
              <span style={{ fontSize: 12, color: '#6b7280' }}>{lead.contact}</span>
              <StatusPill status={lead.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Homepage() {
  const navigate = useNavigate();
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const colors = ['#6366f1','#8b5cf6','#3b82f6','#10b981','#f59e0b','#ec4899','#06b6d4'];
    const balls = Array.from({ length: 30 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 80 + 20,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      color: colors[Math.floor(Math.random() * colors.length)],
      opacity: Math.random() * 0.18 + 0.05,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      balls.forEach(b => {
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = b.color;
        ctx.globalAlpha = b.opacity;
        ctx.fill();
        ctx.globalAlpha = 1;
        b.x += b.vx; b.y += b.vy;
        if (b.x < -b.r) b.x = canvas.width + b.r;
        if (b.x > canvas.width + b.r) b.x = -b.r;
        if (b.y < -b.r) b.y = canvas.height + b.r;
        if (b.y > canvas.height + b.r) b.y = -b.r;
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Navbar */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(12px)',
        borderBottom: '1px solid #e8eaed', padding: '0 40px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64,
      }}>
        <div className="syne" style={{ fontSize: 20 }}>
          <span style={{ color: '#0f1117' }}>Prosp</span>
          <span style={{ color: '#6366f1' }}>era</span>
        </div>
        <div style={{ display: 'flex', gap: 32 }}>
          {['Product', 'Pricing', 'Over ons'].map(item => (
            <a key={item} href="#" style={{ fontSize: 14, color: '#6b7280', textDecoration: 'none' }}>{item}</a>
          ))}
        </div>
        <button
          onClick={() => navigate('/dashboard')}
          style={{ background: '#6366f1', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 20px', fontSize: 14, cursor: 'pointer', fontWeight: 500 }}
        >
          Start gratis
        </button>
      </nav>

      {/* Hero */}
      <section style={{
        position: 'relative', minHeight: '100vh',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        textAlign: 'center', padding: '120px 24px 80px', overflow: 'hidden',
        background: '#fafbff',
      }}>
        <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.6, zIndex: 0 }} />

        <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div className="animate-fadeup" style={{ animationDelay: '0s', background: '#eef2ff', border: '1px solid #c7d2fe', borderRadius: 100, padding: '4px 16px', fontSize: 12, fontWeight: 500, color: '#6366f1', display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 28 }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#6366f1', animation: 'pulse 2s infinite' }} />
            AI-powered lead outreach
          </div>

          <h1 className="animate-fadeup syne" style={{ animationDelay: '0.1s', fontSize: 'clamp(40px, 6vw, 68px)', letterSpacing: '-2px', lineHeight: 1.05, marginBottom: 0 }}>
            <span style={{ color: '#0f1117', display: 'block' }}>Vind leads.</span>
            <span style={{ color: '#6366f1', display: 'block' }}>Sluit deals.</span>
          </h1>

          <p className="animate-fadeup" style={{ animationDelay: '0.2s', fontSize: 17, color: '#6b7280', maxWidth: 480, lineHeight: 1.65, margin: '24px auto 36px' }}>
            Prospera scrapet automatisch potentiële klanten, schrijft gepersonaliseerde berichten en houdt bij wie terugkomt. Alles in één tool.
          </p>

          <div className="animate-fadeup" style={{ animationDelay: '0.3s', display: 'flex', gap: 12, marginBottom: 56, flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              onClick={() => navigate('/dashboard')}
              style={{ background: '#6366f1', color: '#fff', border: 'none', borderRadius: 12, padding: '12px 28px', fontSize: 15, cursor: 'pointer', fontWeight: 500, transition: 'all 150ms' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#4338ca'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = '#6366f1'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              Gratis starten
            </button>
            <button
              style={{ background: '#fff', border: '1.5px solid #e8eaed', borderRadius: 12, padding: '12px 28px', fontSize: 15, cursor: 'pointer', transition: 'all 150ms', color: '#0f1117' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#c7d2fe'; e.currentTarget.style.color = '#6366f1'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#e8eaed'; e.currentTarget.style.color = '#0f1117'; }}
            >
              Bekijk demo
            </button>
          </div>

          <div className="animate-fadeup" style={{ animationDelay: '0.4s', width: '100%', maxWidth: 720 }}>
            <DashboardMockup />
          </div>
        </div>
      </section>

      {/* Social proof */}
      <div style={{ background: '#fff', borderTop: '1px solid #e8eaed', borderBottom: '1px solid #e8eaed', padding: '20px 40px', display: 'flex', alignItems: 'center', gap: 32, overflowX: 'auto' }}>
        <span style={{ fontSize: 11, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.08em', flexShrink: 0 }}>Gebruikt door</span>
        {['Bouwbedrijf Janssen', 'Agency Noor', 'Installateur De Vries', 'Groei Marketing', 'Studio Pixel'].map(name => (
          <span key={name} style={{ fontSize: 13, color: '#9ca3af', fontWeight: 500, flexShrink: 0 }}>{name}</span>
        ))}
      </div>

      {/* How it works */}
      <section style={{ padding: '100px 40px', maxWidth: 960, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <div style={{ color: '#6366f1', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12, fontWeight: 500 }}>HOE HET WERKT</div>
          <h2 className="syne" style={{ fontSize: 'clamp(28px, 4vw, 42px)', letterSpacing: '-1px' }}>Van nul naar volle pipeline</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 40 }}>
          {[
            { n: '01', title: 'Stel je agent in', desc: 'Kies je niche, locatie en bedrijfstype. De agent weet precies wie jouw ideale klant is.' },
            { n: '02', title: 'AI scrapet & schrijft', desc: 'Prospera vindt bedrijven en schrijft een gepersonaliseerd bericht per lead.' },
            { n: '03', title: 'Jij sluit de deal', desc: 'Zie wie reageert, markeer interesse en plan meetings in één dashboard.' },
          ].map(({ n, title, desc }) => (
            <div key={n}>
              <div className="syne" style={{ fontSize: 56, color: '#eef2ff', lineHeight: 1, marginBottom: 12 }}>{n}</div>
              <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 10 }}>{title}</div>
              <div style={{ fontSize: 14, color: '#6b7280', lineHeight: 1.65 }}>{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ background: '#f8f9fb', padding: '100px 40px' }}>
        <div style={{ maxWidth: 960, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <div style={{ color: '#6366f1', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12, fontWeight: 500 }}>FEATURES</div>
            <h2 className="syne" style={{ fontSize: 'clamp(28px, 4vw, 42px)', letterSpacing: '-1px' }}>Alles wat je nodig hebt</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            {[
              { bg: '#eef2ff', icon: '🤖', title: 'AI Agents', desc: 'Meerdere agents voor verschillende niches, draaien automatisch op de achtergrond.' },
              { bg: '#ecfdf5', icon: '🔍', title: 'Smart Scraper', desc: 'Vindt bedrijven via Google en LinkedIn, inclusief emails en contactpersonen.' },
              { bg: '#fffbeb', icon: '✉️', title: 'Bulk Outreach', desc: 'AI schrijft per lead een uniek bericht. Jij keurt goed en verstuurt.' },
              { bg: '#f5f3ff', icon: '📊', title: 'Pipeline View', desc: 'Kanban-stijl overzicht met kleurcodering per status.' },
              { bg: '#eff6ff', icon: '💬', title: 'Reply Tracking', desc: 'Zie wie reageert en wat ze zeggen. AI vat threads samen.' },
              { bg: '#fef2f2', icon: '📅', title: 'Meeting Booker', desc: 'Stuur automatisch een Calendly-link zodra een lead interesse toont.' },
            ].map(({ bg, icon, title, desc }) => (
              <div
                key={title}
                style={{ background: '#fff', border: '1px solid #e8eaed', borderRadius: 12, padding: 24, transition: 'all 200ms', cursor: 'default' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.borderColor = '#c7d2fe'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(99,102,241,0.1)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = '#e8eaed'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                <div style={{ width: 40, height: 40, borderRadius: 10, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, marginBottom: 14 }}>{icon}</div>
                <div className="syne" style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{title}</div>
                <div style={{ fontSize: 13, color: '#6b7280', lineHeight: 1.65 }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section style={{ padding: '100px 40px', maxWidth: 900, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <div style={{ color: '#6366f1', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12, fontWeight: 500 }}>PRICING</div>
          <h2 className="syne" style={{ fontSize: 'clamp(28px, 4vw, 42px)', letterSpacing: '-1px' }}>Simpel, eerlijk geprijsd</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {[
            {
              name: 'Starter', price: '€99', featured: false,
              features: ['1 agent', '50 leads/maand', 'Email outreach', 'Pipeline dashboard'],
            },
            {
              name: 'Groei', price: '€199', featured: true,
              features: ['5 agents', 'Onbeperkte leads', 'Email + LinkedIn', 'Reply tracking + AI samenvatting'],
            },
            {
              name: 'Pro', price: '€299', featured: false,
              features: ['Onbeperkte agents', 'White-label', 'API toegang', 'Priority support'],
            },
          ].map(({ name, price, featured, features }) => (
            <div key={name} style={{ position: 'relative' }}>
              {featured && (
                <div style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: '#6366f1', color: '#fff', borderRadius: 100, padding: '4px 12px', fontSize: 11, fontWeight: 500, whiteSpace: 'nowrap', zIndex: 1 }}>
                  Meest gekozen
                </div>
              )}
              <div style={{
                background: '#fff', borderRadius: 16, padding: '28px 24px',
                border: featured ? '2px solid #6366f1' : '1px solid #e8eaed',
                boxShadow: featured ? '0 8px 32px rgba(99,102,241,0.15)' : 'none',
              }}>
                <div style={{ fontSize: 12, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>{name}</div>
                <div className="syne" style={{ fontSize: 36, letterSpacing: '-1px', marginBottom: 2 }}>{price}</div>
                <div style={{ fontSize: 13, color: '#6b7280', marginBottom: 24 }}>per maand</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28 }}>
                  {features.map(f => (
                    <div key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14 }}>
                      <span style={{ color: '#10b981', marginTop: 1 }}>✓</span>
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => navigate('/dashboard')}
                  style={{
                    width: '100%', padding: '10px', borderRadius: 10, fontSize: 14, cursor: 'pointer', fontWeight: 500,
                    background: featured ? '#6366f1' : '#fff',
                    color: featured ? '#fff' : '#0f1117',
                    border: featured ? 'none' : '1.5px solid #e8eaed',
                    transition: 'all 150ms',
                  }}
                >
                  Aan de slag
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: '#6366f1', padding: '100px 40px', textAlign: 'center' }}>
        <h2 className="syne" style={{ fontSize: 40, color: '#fff', letterSpacing: '-1px', marginBottom: 12 }}>Klaar om te groeien?</h2>
        <p style={{ color: 'rgba(255,255,255,0.75)', marginBottom: 32, fontSize: 16 }}>Start vandaag gratis. Geen creditcard nodig.</p>
        <button
          onClick={() => navigate('/dashboard')}
          style={{ background: '#fff', color: '#6366f1', border: 'none', borderRadius: 12, padding: '16px 32px', fontSize: 15, cursor: 'pointer', fontWeight: 600, transition: 'all 150ms' }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.15)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
        >
          Gratis starten
        </button>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid #e8eaed', padding: '32px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="syne" style={{ fontSize: 18 }}>
          <span style={{ color: '#0f1117' }}>Prosp</span>
          <span style={{ color: '#6366f1' }}>era</span>
        </div>
        <div style={{ fontSize: 13, color: '#6b7280' }}>© 2025 Prospera · Privacy · Voorwaarden</div>
      </footer>
    </div>
  );
}
