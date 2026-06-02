import { useState } from 'react';
import { X } from 'lucide-react';

const steps = ['Basisinfo', 'Targeting', 'Berichten'];

export default function AgentPanel({ open, onClose }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: '', niche: '', location: '', type: '' });

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  return (
    <>
      {open && (
        <div
          onClick={onClose}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.3)', zIndex: 99 }}
        />
      )}
      <div style={{
        position: 'fixed', top: 0, right: 0, width: 420, height: '100vh',
        background: '#fff', boxShadow: '-4px 0 24px rgba(0,0,0,0.12)',
        zIndex: 100, transform: open ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 300ms ease', display: 'flex', flexDirection: 'column',
        overflowY: 'auto',
      }}>
        <div style={{ padding: '24px 24px 20px', borderBottom: '1px solid #e8eaed', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="syne" style={{ fontSize: 18 }}>Nieuwe Agent</div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280' }}><X size={20} /></button>
        </div>

        <div style={{ padding: '20px 24px', borderBottom: '1px solid #e8eaed' }}>
          <div style={{ display: 'flex', gap: 0 }}>
            {steps.map((s, i) => (
              <div key={s} style={{ display: 'flex', alignItems: 'center', flex: i < steps.length - 1 ? 1 : undefined }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: i <= step ? '#6366f1' : '#e8eaed', color: i <= step ? '#fff' : '#6b7280',
                    fontSize: 12, fontWeight: 500, flexShrink: 0,
                  }}>{i + 1}</div>
                  <span style={{ fontSize: 13, color: i <= step ? '#6366f1' : '#6b7280', fontWeight: i === step ? 500 : 400 }}>{s}</span>
                </div>
                {i < steps.length - 1 && (
                  <div style={{ flex: 1, height: 1, background: '#e8eaed', margin: '0 12px' }} />
                )}
              </div>
            ))}
          </div>
        </div>

        <div style={{ padding: 24, flex: 1 }}>
          {step === 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 6 }}>Agent naam</label>
                <input name="name" value={form.name} onChange={handleChange} placeholder="bijv. Webdesign NL" style={{ width: '100%', padding: '10px 14px', border: '1px solid #e8eaed', borderRadius: 8, fontSize: 14, outline: 'none' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 6 }}>Niche / branche</label>
                <input name="niche" value={form.niche} onChange={handleChange} placeholder="bijv. Restaurants, Webshops, Bouwbedrijven" style={{ width: '100%', padding: '10px 14px', border: '1px solid #e8eaed', borderRadius: 8, fontSize: 14, outline: 'none' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 6 }}>Locatie / regio</label>
                <input name="location" value={form.location} onChange={handleChange} placeholder="bijv. Amsterdam, Nederland" style={{ width: '100%', padding: '10px 14px', border: '1px solid #e8eaed', borderRadius: 8, fontSize: 14, outline: 'none' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 6 }}>Bedrijfstype</label>
                <select name="type" value={form.type} onChange={handleChange} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e8eaed', borderRadius: 8, fontSize: 14, outline: 'none', background: '#fff' }}>
                  <option value="">Selecteer type</option>
                  <option>MKB (1–10 medewerkers)</option>
                  <option>Middelgroot (10–50 medewerkers)</option>
                  <option>Enterprise (50+ medewerkers)</option>
                </select>
              </div>
            </div>
          )}
          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 6 }}>Maximaal leads per dag</label>
                <input type="number" defaultValue={20} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e8eaed', borderRadius: 8, fontSize: 14, outline: 'none' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 6 }}>Kanaal</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {['Email', 'LinkedIn', 'WhatsApp'].map(ch => (
                    <label key={ch} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, cursor: 'pointer' }}>
                      <input type="checkbox" defaultChecked={ch === 'Email'} />
                      {ch}
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}
          {step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 6 }}>Berichttoon</label>
                <select style={{ width: '100%', padding: '10px 14px', border: '1px solid #e8eaed', borderRadius: 8, fontSize: 14, outline: 'none', background: '#fff' }}>
                  <option>Professioneel</option>
                  <option>Casual</option>
                  <option>Formeel</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 6 }}>Bericht template (optioneel)</label>
                <textarea rows={6} placeholder="AI genereert automatisch een persoonlijk bericht per lead. Je kunt hier een basis template opgeven..." style={{ width: '100%', padding: '10px 14px', border: '1px solid #e8eaed', borderRadius: 8, fontSize: 14, outline: 'none', resize: 'vertical' }} />
              </div>
            </div>
          )}
        </div>

        <div style={{ padding: 24, borderTop: '1px solid #e8eaed', display: 'flex', justifyContent: 'space-between' }}>
          {step > 0 && (
            <button onClick={() => setStep(s => s - 1)} style={{ background: '#f8f9fb', border: '1px solid #e8eaed', borderRadius: 8, padding: '10px 20px', fontSize: 14, cursor: 'pointer' }}>
              ← Terug
            </button>
          )}
          <div style={{ marginLeft: 'auto' }}>
            {step < 2 ? (
              <button onClick={() => setStep(s => s + 1)} style={{ background: '#6366f1', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 20px', fontSize: 14, cursor: 'pointer', fontWeight: 500 }}>
                Volgende stap →
              </button>
            ) : (
              <button onClick={onClose} style={{ background: '#6366f1', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 20px', fontSize: 14, cursor: 'pointer', fontWeight: 500 }}>
                Agent aanmaken ✓
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
