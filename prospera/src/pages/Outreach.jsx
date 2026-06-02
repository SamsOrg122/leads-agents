import { useState } from 'react';
import { Send, Check, X } from 'lucide-react';
import { outreachItems } from '../data/mockData';
import StatusPill from '../components/StatusPill';

export default function Outreach() {
  const [selected, setSelected] = useState(outreachItems[0]);
  const [message, setMessage] = useState(outreachItems[0].message);
  const [filterStatus, setFilterStatus] = useState('');

  const filtered = filterStatus ? outreachItems.filter(i => i.status === filterStatus) : outreachItems;

  const handleSelect = item => {
    setSelected(item);
    setMessage(item.message);
  };

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 80px)', margin: -40, marginTop: -40 }}>
      {/* Left panel */}
      <div style={{ width: 380, borderRight: '1px solid #e8eaed', background: '#fff', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        <div style={{ padding: '24px 20px 16px', borderBottom: '1px solid #e8eaed' }}>
          <h2 className="syne" style={{ fontSize: 20, marginBottom: 14 }}>Outreach</h2>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {['', 'Sent', 'Replied', 'Interested', 'Meeting'].map(s => (
              <button
                key={s}
                onClick={() => setFilterStatus(s)}
                style={{
                  padding: '4px 12px', borderRadius: 100, fontSize: 12, cursor: 'pointer', border: 'none', fontWeight: 500,
                  background: filterStatus === s ? '#6366f1' : '#f3f4f6',
                  color: filterStatus === s ? '#fff' : '#6b7280',
                }}
              >
                {s || 'Alle'}
              </button>
            ))}
          </div>
        </div>
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {filtered.map(item => (
            <div
              key={item.id}
              onClick={() => handleSelect(item)}
              style={{
                padding: '14px 20px', cursor: 'pointer', borderBottom: '1px solid #f3f4f6',
                background: selected?.id === item.id ? '#eef2ff' : 'transparent',
                borderLeft: selected?.id === item.id ? '2px solid #6366f1' : '2px solid transparent',
                transition: 'all 100ms',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 14, fontWeight: 500 }}>{item.company}</span>
                <span style={{ fontSize: 11, color: '#6b7280' }}>{item.time}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: '#6b7280' }}>{item.contact}</span>
                <StatusPill status={item.status} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div style={{ flex: 1, background: '#fff', padding: 32, display: 'flex', flexDirection: 'column', gap: 24, overflowY: 'auto' }}>
        {selected ? (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <h2 className="syne" style={{ fontSize: 22, marginBottom: 6 }}>{selected.company}</h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 13, color: '#6b7280' }}>{selected.contact}</span>
                  <span style={{ background: '#eef2ff', color: '#6366f1', borderRadius: 100, padding: '2px 10px', fontSize: 11, fontWeight: 500 }}>{selected.agent}</span>
                  <StatusPill status={selected.status} />
                </div>
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 8 }}>Bericht</label>
              <textarea
                value={message}
                onChange={e => setMessage(e.target.value)}
                rows={10}
                style={{ width: '100%', padding: '14px', border: '1px solid #e8eaed', borderRadius: 10, fontSize: 14, outline: 'none', resize: 'vertical', lineHeight: 1.65, fontFamily: 'DM Sans, sans-serif' }}
              />
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <button style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#6366f1', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 20px', fontSize: 14, cursor: 'pointer', fontWeight: 500 }}>
                <Send size={14} /> Verstuur
              </button>
              <button style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#ecfdf5', color: '#059669', border: 'none', borderRadius: 8, padding: '10px 20px', fontSize: 14, cursor: 'pointer', fontWeight: 500 }}>
                <Check size={14} /> Goedkeuren
              </button>
              <button style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fef2f2', color: '#dc2626', border: 'none', borderRadius: 8, padding: '10px 20px', fontSize: 14, cursor: 'pointer', fontWeight: 500 }}>
                <X size={14} /> Afwijzen
              </button>
            </div>

            {selected.reply && (
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 12 }}>Reactie ontvangen</div>
                <div style={{ background: '#f8f9fb', borderRadius: '4px 12px 12px 12px', padding: '14px 16px', fontSize: 14, lineHeight: 1.65, borderLeft: '3px solid #10b981' }}>
                  {selected.reply}
                </div>
              </div>
            )}
          </>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#6b7280' }}>
            Selecteer een bericht
          </div>
        )}
      </div>
    </div>
  );
}
