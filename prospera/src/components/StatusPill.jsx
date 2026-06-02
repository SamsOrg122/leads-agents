const statusMap = {
  'New':        { bg: '#eef2ff', color: '#6366f1', label: 'Nieuw' },
  'Sent':       { bg: '#fffbeb', color: '#d97706', label: 'Verstuurd' },
  'Replied':    { bg: '#eff6ff', color: '#2563eb', label: 'Gereageerd' },
  'Interested': { bg: '#ecfdf5', color: '#059669', label: 'Interested' },
  'Meeting':    { bg: '#f5f3ff', color: '#7c3aed', label: 'Meeting' },
  'Lost':       { bg: '#fef2f2', color: '#dc2626', label: 'Lost' },
};

export default function StatusPill({ status }) {
  const s = statusMap[status] || statusMap['New'];
  return (
    <span style={{ background: s.bg, color: s.color, padding: '3px 10px', borderRadius: 100, fontSize: 11, fontWeight: 500, whiteSpace: 'nowrap' }}>
      {s.label}
    </span>
  );
}
