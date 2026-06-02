import { useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Bot, Users, Mail, Kanban, Settings } from 'lucide-react';

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { label: 'Agents', icon: Bot, path: '/dashboard/agents' },
  { label: 'Leads', icon: Users, path: '/dashboard/leads' },
  { label: 'Outreach', icon: Mail, path: '/dashboard/outreach' },
  { label: 'Pipeline', icon: Kanban, path: '/dashboard/pipeline' },
  { label: 'Instellingen', icon: Settings, path: '/dashboard/settings' },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div style={{
      position: 'fixed', left: 0, top: 0, width: 240, height: '100vh',
      background: '#fff', borderRight: '1px solid #e8eaed',
      display: 'flex', flexDirection: 'column', zIndex: 50,
    }}>
      <div style={{ padding: '24px 24px 20px' }}>
        <div className="syne" style={{ fontSize: 20 }}>
          <span style={{ color: '#0f1117' }}>Prosp</span>
          <span style={{ color: '#6366f1' }}>era</span>
        </div>
        <div style={{ fontSize: 11, color: '#6b7280', marginTop: 2 }}>AI Lead Outreach</div>
      </div>

      <nav style={{ flex: 1, paddingTop: 8 }}>
        {navItems.map(({ label, icon: Icon, path }) => {
          const isActive = path === '/dashboard'
            ? location.pathname === '/dashboard'
            : location.pathname.startsWith(path);
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              style={{
                display: 'flex', alignItems: 'center', gap: 12,
                width: '100%', padding: '10px 20px', border: 'none', background: 'none',
                cursor: 'pointer', textAlign: 'left', fontSize: 14,
                color: isActive ? '#6366f1' : '#6b7280',
                fontWeight: isActive ? 500 : 400,
                background: isActive ? '#eef2ff' : 'transparent',
                borderLeft: isActive ? '3px solid #6366f1' : '3px solid transparent',
                borderRadius: '0 8px 8px 0',
                transition: 'all 150ms',
              }}
              onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = '#f8f9fb'; }}
              onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}
            >
              <Icon size={18} />
              {label}
            </button>
          );
        })}
      </nav>

      <div style={{ padding: '20px 24px', borderTop: '1px solid #e8eaed', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#eef2ff', color: '#6366f1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 500, flexShrink: 0 }}>JD</div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 500 }}>Jan de Vries</div>
          <span style={{ background: '#eef2ff', color: '#6366f1', borderRadius: 100, padding: '2px 8px', fontSize: 11 }}>Pro plan</span>
        </div>
      </div>
    </div>
  );
}
