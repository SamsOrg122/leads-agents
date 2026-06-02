import { useState } from 'react';
import { Search, Download } from 'lucide-react';
import { leads } from '../data/mockData';
import StatusPill from '../components/StatusPill';
import LeadPanel from '../components/LeadPanel';

const statusCounts = { New: 0, Sent: 0, Replied: 0, Interested: 0, Meeting: 0, Lost: 0 };
leads.forEach(l => { statusCounts[l.status] = (statusCounts[l.status] || 0) + 1; });

const statCards = [
  { label: 'Totaal', value: leads.length, color: '#6366f1' },
  { label: 'Nieuw', value: statusCounts.New, color: '#6366f1' },
  { label: 'Verstuurd', value: statusCounts.Sent, color: '#f59e0b' },
  { label: 'Gereageerd', value: statusCounts.Replied, color: '#3b82f6' },
  { label: 'Interested', value: statusCounts.Interested, color: '#10b981' },
  { label: 'Meeting', value: statusCounts.Meeting, color: '#8b5cf6' },
];

export default function Leads() {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterAgent, setFilterAgent] = useState('');
  const [selectedLead, setSelectedLead] = useState(null);

  const filtered = leads.filter(l => {
    const q = search.toLowerCase();
    const matchSearch = !q || l.company.toLowerCase().includes(q) || l.contact.toLowerCase().includes(q) || l.email.toLowerCase().includes(q);
    const matchStatus = !filterStatus || l.status === filterStatus;
    const matchAgent = !filterAgent || l.agent === filterAgent;
    return matchSearch && matchStatus && matchAgent;
  });

  const agents = [...new Set(leads.map(l => l.agent))];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <h1 className="syne" style={{ fontSize: 28 }}>Leads</h1>
          <span style={{ background: '#e8eaed', borderRadius: 100, padding: '2px 10px', fontSize: 13, color: '#6b7280' }}>{leads.length} totaal</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: 12, marginBottom: 24 }}>
        {statCards.map(({ label, value, color }) => (
          <div key={label} style={{ background: '#fff', border: '1px solid #e8eaed', borderLeft: `4px solid ${color}`, borderRadius: 8, padding: '12px 16px' }}>
            <div className="syne" style={{ fontSize: 20, color }}>{value}</div>
            <div style={{ fontSize: 11, color: '#6b7280', marginTop: 2 }}>{label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 24, alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, maxWidth: 280 }}>
          <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#6b7280' }} />
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Zoek leads..."
            style={{ width: '100%', padding: '9px 12px 9px 34px', border: '1px solid #e8eaed', borderRadius: 8, fontSize: 13, outline: 'none' }}
          />
        </div>
        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={{ padding: '9px 12px', border: '1px solid #e8eaed', borderRadius: 8, fontSize: 13, outline: 'none', background: '#fff' }}>
          <option value="">Alle statussen</option>
          {Object.keys(statusCounts).map(s => <option key={s}>{s}</option>)}
        </select>
        <select value={filterAgent} onChange={e => setFilterAgent(e.target.value)} style={{ padding: '9px 12px', border: '1px solid #e8eaed', borderRadius: 8, fontSize: 13, outline: 'none', background: '#fff' }}>
          <option value="">Alle agents</option>
          {agents.map(a => <option key={a}>{a}</option>)}
        </select>
        <button style={{ display: 'flex', alignItems: 'center', gap: 6, marginLeft: 'auto', background: '#fff', border: '1px solid #e8eaed', borderRadius: 8, padding: '9px 16px', fontSize: 13, cursor: 'pointer' }}>
          <Download size={14} /> Export
        </button>
      </div>

      <div style={{ background: '#fff', border: '1px solid #e8eaed', borderRadius: 12, overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.5fr 2fr 1.5fr 1fr 1fr', padding: '10px 20px', background: '#f8f9fb', borderBottom: '1px solid #e8eaed' }}>
          {['Bedrijf', 'Contact', 'Email', 'Agent', 'Status', 'Datum'].map(h => (
            <span key={h} style={{ fontSize: 11, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 500 }}>{h}</span>
          ))}
        </div>
        {filtered.map((lead, i) => (
          <div
            key={lead.id}
            onClick={() => setSelectedLead(lead)}
            style={{
              display: 'grid', gridTemplateColumns: '2fr 1.5fr 2fr 1.5fr 1fr 1fr',
              padding: '13px 20px', alignItems: 'center', cursor: 'pointer',
              borderBottom: i < filtered.length - 1 ? '1px solid #f3f4f6' : 'none',
              transition: 'background 100ms',
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#fafbff'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <span style={{ fontSize: 13, fontWeight: 500 }}>{lead.company}</span>
            <span style={{ fontSize: 13, color: '#6b7280' }}>{lead.contact}</span>
            <span style={{ fontSize: 13, color: '#6b7280', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{lead.email}</span>
            <span style={{ fontSize: 12, color: '#6b7280' }}>{lead.agent}</span>
            <StatusPill status={lead.status} />
            <span style={{ fontSize: 12, color: '#6b7280' }}>{lead.date}</span>
          </div>
        ))}
      </div>

      <LeadPanel lead={selectedLead} open={!!selectedLead} onClose={() => setSelectedLead(null)} />
    </div>
  );
}
