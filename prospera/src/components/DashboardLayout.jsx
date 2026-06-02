import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function DashboardLayout() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ marginLeft: 240, flex: 1, background: '#f8f9fb', minHeight: '100vh', padding: 40 }}>
        <Outlet />
      </main>
    </div>
  );
}
