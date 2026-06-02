import { X, ExternalLink } from 'lucide-react';
import StatusPill from './StatusPill';

const statusOptions = ['New', 'Sent', 'Replied', 'Interested', 'Meeting', 'Lost'];

export default function LeadPanel({ lead, open, onClose }) {
  if (!lead) return null;
  return (
    <>
      {open && <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.3)', zIndex: 99 }} />}
      <div style={{
        position: 'fixed', top: 0, right: 0, width: 460, height: '100vh',
        background: '#fff', boxShadow: '-4px 0 24px rgba(0,0,0,0.12)',
        zIndex: 100, transform: open ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 300ms ease', display: 'flex', flexDirection: 'column', overflowY: 'auto',
      }}>
        <div style={{ padding: '24px 24px 20px', borderBottom: '1px solid #e8eaed', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div className="syne" style={{ fontSize: 20 }}>{lead.company}</div>
            <a href={`https://${lead.website}`} target="_blank" rel="noopener noreferrer" style={{ fontSize: 13, color: '#6366f1', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
              {lead.website} <ExternalLink size={12} />
            </a>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280' }}><X size={20} /></button>
        </div>

        <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ background: '#f8f9fb', borderRadius: 10, padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { label: 'Contactpersoon', value: lead.contact },
              { label: 'Email', value: lead.email },
              { label: 'Telefoon', value: lead.phone },
              { label: 'Agent', value: lead.agent },
            ].map(({ label, value }) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                <span style={{ color: '#6b7280' }}>{label}</span>
                <span style={{ fontWeight: 500 }}>{value}</span>
              </div>
            ))}
          </div>

          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 8 }}>Status</label>
            <select defaultValue={lead.status} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e8eaed', borderRadius: 8, fontSize: 14, outline: 'none', background: '#fff' }}>
              {statusOptions.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>

          {lead.aiSummary && (
            <div style={{ background: '#eef2ff', borderLeft: '4px solid #6366f1', borderRadius: '0 8px 8px 0', padding: 16 }}>
              <div style={{ fontSize: 12, fontWeight: 500, color: '#6366f1', marginBottom: 8 }}>✨ AI Samenvatting</div>
              <p style={{ fontSize: 13, color: '#3730a3', fontStyle: 'italic', lineHeight: 1.65 }}>{lead.aiSummary}</p>
            </div>
          )}

          <div>
            <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 12 }}>Conversatie</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ background: '#f8f9fb', borderRadius: '12px 12px 12px 4px', padding: '10px 14px', fontSize: 13, maxWidth: '85%', lineHeight: 1.6 }}>
                Hoi, ik zag jullie website en wilde even contact opnemen over een verbetering...
              </div>
              {lead.status !== 'Sent' && lead.status !== 'New' && (
                <div style={{ background: '#eef2ff', borderRadius: '12px 12px 4px 12px', padding: '10px 14px', fontSize: 13, maxWidth: '85%', alignSelf: 'flex-end', lineHeight: 1.6 }}>
                  Bedankt voor je bericht! We zijn inderdaad geïnteresseerd...
                </div>
              )}
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 8 }}>Notities</label>
            <textarea rows={4} placeholder="Voeg een notitie toe..." style={{ width: '100%', padding: '10px 14px', border: '1px solid #e8eaed', borderRadius: 8, fontSize: 13, outline: 'none', resize: 'vertical', lineHeight: 1.6 }} />
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <button style={{ flex: 1, background: '#6366f1', color: '#fff', border: 'none', borderRadius: 8, padding: '10px', fontSize: 13, cursor: 'pointer', fontWeight: 500 }}>Bericht sturen</button>
            <button style={{ flex: 1, background: '#f8f9fb', border: '1px solid #e8eaed', borderRadius: 8, padding: '10px', fontSize: 13, cursor: 'pointer' }}>Meeting plannen</button>
          </div>
        </div>
      </div>
    </>
  );
}
