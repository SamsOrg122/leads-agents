import { MoreHorizontal, Play, Pause } from 'lucide-react';

export default function AgentCard({ agent }) {
  const isActive = agent.status === 'Actief';
  return (
    <div style={{
      background: '#fff', borderRadius: 12, padding: 24,
      border: '1px solid #e8eaed', borderLeft: '4px solid #6366f1',
      boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
        <div className="syne" style={{ fontSize: 16 }}>{agent.name}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{
            background: isActive ? '#ecfdf5' : '#fef9c3',
            color: isActive ? '#059669' : '#ca8a04',
            padding: '3px 10px', borderRadius: 100, fontSize: 11, fontWeight: 500,
          }}>{agent.status}</span>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280', padding: 2 }}>
            <MoreHorizontal size={16} />
          </button>
        </div>
      </div>
      <div style={{ fontSize: 13, color: '#6b7280', marginBottom: 20 }}>{agent.description}</div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 16 }}>
        {[
          { label: 'Leads', value: agent.leads, color: '#6366f1' },
          { label: 'Verstuurd', value: agent.sent, color: '#f59e0b' },
          { label: 'Gereageerd', value: agent.replied, color: '#3b82f6' },
          { label: 'Meetings', value: agent.meetings, color: '#8b5cf6' },
        ].map(({ label, value, color }) => (
          <div key={label} style={{ textAlign: 'center' }}>
            <div className="syne" style={{ fontSize: 22, color }}>{value}</div>
            <div style={{ fontSize: 11, color: '#6b7280' }}>{label}</div>
          </div>
        ))}
      </div>

      <div style={{ borderTop: '1px solid #e8eaed', paddingTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 12, color: '#6b7280' }}>Laatste run: {agent.lastRun}</span>
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={{ background: '#f8f9fb', border: '1px solid #e8eaed', borderRadius: 8, padding: '6px 14px', fontSize: 12, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
            {isActive ? <Pause size={12} /> : <Play size={12} />}
            {isActive ? 'Pauzeer' : 'Start'}
          </button>
          <button style={{ background: '#6366f1', color: '#fff', border: 'none', borderRadius: 8, padding: '6px 14px', fontSize: 12, cursor: 'pointer' }}>
            Bewerken
          </button>
        </div>
      </div>
    </div>
  );
}
