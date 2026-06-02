import { pipelineColumns } from '../data/mockData';

export default function Pipeline() {
  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 className="syne" style={{ fontSize: 28 }}>Pipeline</h1>
        <p style={{ fontSize: 14, color: '#6b7280', marginTop: 4 }}>Sleep kaarten om de status bij te werken</p>
      </div>

      <div style={{ overflowX: 'auto', paddingBottom: 16 }}>
        <div style={{ display: 'flex', gap: 16, minWidth: 'max-content', padding: '4px 4px 8px' }}>
          {pipelineColumns.map(col => (
            <div key={col.id} style={{ width: 260, flexShrink: 0 }}>
              <div style={{
                background: '#fff', border: '1px solid #e8eaed', borderRadius: 12,
                borderTop: `3px solid ${col.color}`, padding: 16,
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{col.title}</span>
                  <span style={{ background: '#f3f4f6', borderRadius: 100, padding: '2px 8px', fontSize: 11, color: '#6b7280', fontWeight: 500 }}>{col.cards.length}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {col.cards.map(card => (
                    <div
                      key={card.id}
                      style={{
                        background: '#fff', border: '1px solid #e8eaed', borderRadius: 8,
                        padding: 14, cursor: 'grab', transition: 'all 150ms',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.08)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                      onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; }}
                    >
                      <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 4 }}>{card.company}</div>
                      <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 10 }}>{card.contact}</div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ background: col.color + '18', color: col.color, borderRadius: 100, padding: '2px 8px', fontSize: 11, fontWeight: 500 }}>{card.value}</span>
                        <span style={{ fontSize: 10, color: '#9ca3af' }}>{card.agent}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
