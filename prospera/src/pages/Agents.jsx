import { useState } from 'react';
import { Plus } from 'lucide-react';
import { agents } from '../data/mockData';
import AgentCard from '../components/AgentCard';
import AgentPanel from '../components/AgentPanel';

const stats = [
  { label: 'Actieve agents', value: '3', color: '#6366f1' },
  { label: 'Leads deze week', value: '47', color: '#10b981' },
  { label: 'Gereageerd', value: '12', color: '#3b82f6' },
  { label: 'Meetings', value: '3', color: '#8b5cf6' },
];

export default function Agents() {
  const [panelOpen, setPanelOpen] = useState(false);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
        <h1 className="syne" style={{ fontSize: 28 }}>Jouw Agents</h1>
        <button
          onClick={() => setPanelOpen(true)}
          style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#6366f1', color: '#fff', border: 'none', borderRadius: 10, padding: '10px 18px', fontSize: 14, cursor: 'pointer', fontWeight: 500 }}
        >
          <Plus size={16} /> Nieuwe Agent
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 28 }}>
        {stats.map(({ label, value, color }) => (
          <div key={label} style={{ background: '#fff', border: '1px solid #e8eaed', borderLeft: `4px solid ${color}`, borderRadius: 8, padding: '12px 16px' }}>
            <div className="syne" style={{ fontSize: 20, color }}>{value}</div>
            <div style={{ fontSize: 11, color: '#6b7280', marginTop: 2 }}>{label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 20 }}>
        {agents.map(agent => <AgentCard key={agent.id} agent={agent} />)}
        <div
          onClick={() => setPanelOpen(true)}
          style={{
            border: '2px dashed #d1d5db', borderRadius: 12, padding: 32,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', minHeight: 200, gap: 12, transition: 'all 150ms',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = '#a5b4fc'; e.currentTarget.style.background = '#fafbff'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = '#d1d5db'; e.currentTarget.style.background = 'transparent'; }}
        >
          <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, color: '#9ca3af' }}>+</div>
          <span style={{ fontSize: 14, color: '#6b7280', fontWeight: 500 }}>Nieuwe agent aanmaken</span>
        </div>
      </div>

      <AgentPanel open={panelOpen} onClose={() => setPanelOpen(false)} />
    </div>
  );
}
