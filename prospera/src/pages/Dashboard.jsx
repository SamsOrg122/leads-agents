import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts';
import { lineChartData, pieChartData, activityFeed } from '../data/mockData';

const metricCards = [
  { label: 'Leads deze maand', value: '284', color: '#6366f1', trend: '+23% vs vorige maand' },
  { label: 'Responspercentage', value: '26.8%', color: '#10b981', trend: '+4.2%' },
  { label: 'Meetings gepland', value: '6', color: '#8b5cf6', trend: '+2 deze week' },
  { label: 'Actieve agents', value: '3', color: '#f59e0b', trend: null },
];

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: '#fff', border: '1px solid #e8eaed', borderRadius: 8, padding: '8px 12px', fontSize: 12 }}>
      <div style={{ color: '#6b7280', marginBottom: 2 }}>{label}</div>
      <div style={{ fontWeight: 600, color: '#6366f1' }}>{payload[0].value} leads</div>
    </div>
  );
}

export default function Dashboard() {
  const total = pieChartData.reduce((s, d) => s + d.value, 0);

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 className="syne" style={{ fontSize: 28, marginBottom: 4 }}>Dashboard</h1>
        <p style={{ fontSize: 15, color: '#6b7280' }}>Goedemorgen, Jan 👋</p>
      </div>

      {/* Metric cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 28 }}>
        {metricCards.map(({ label, value, color, trend }) => (
          <div key={label} style={{ background: '#fff', border: '1px solid #e8eaed', borderRadius: 12, padding: 24 }}>
            <div style={{ fontSize: 11, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>{label}</div>
            <div className="syne" style={{ fontSize: 32, color, marginBottom: trend ? 8 : 0 }}>{value}</div>
            {trend && (
              <span style={{ background: '#ecfdf5', color: '#059669', borderRadius: 100, padding: '3px 8px', fontSize: 11, fontWeight: 500 }}>{trend}</span>
            )}
          </div>
        ))}
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: 20, marginBottom: 28 }}>
        <div style={{ background: '#fff', border: '1px solid #e8eaed', borderRadius: 12, padding: 24 }}>
          <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 20 }}>Leads per dag</div>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={lineChartData} margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#9ca3af' }} tickLine={false} axisLine={false} interval={4} />
              <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="leads" stroke="#6366f1" strokeWidth={2} dot={false} fill="rgba(99,102,241,0.08)" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: '#fff', border: '1px solid #e8eaed', borderRadius: 12, padding: 24 }}>
          <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 16 }}>Status verdeling</div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={pieChartData} cx="50%" cy="50%" innerRadius={48} outerRadius={75} dataKey="value" paddingAngle={2}>
                {pieChartData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 8 }}>
            {pieChartData.map(({ name, value, color }) => (
              <div key={name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 2, background: color, flexShrink: 0 }} />
                  <span>{name}</span>
                </div>
                <div style={{ display: 'flex', gap: 12, color: '#6b7280' }}>
                  <span>{value}</span>
                  <span>{Math.round(value / total * 100)}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Activity feed */}
      <div style={{ background: '#fff', border: '1px solid #e8eaed', borderRadius: 12, padding: 24 }}>
        <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 20 }}>Recente activiteit</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {activityFeed.map(({ id, color, text, time }, i) => (
            <div key={id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: i < activityFeed.length - 1 ? '1px solid #f3f4f6' : 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: color, flexShrink: 0 }} />
                <span style={{ fontSize: 14 }}>{text}</span>
              </div>
              <span style={{ fontSize: 12, color: '#6b7280', flexShrink: 0, marginLeft: 16 }}>{time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
