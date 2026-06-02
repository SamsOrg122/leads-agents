export default function Settings() {
  return (
    <div>
      <h1 className="syne" style={{ fontSize: 28, marginBottom: 8 }}>Instellingen</h1>
      <p style={{ fontSize: 14, color: '#6b7280' }}>Beheer je account en voorkeuren.</p>

      <div style={{ marginTop: 32, background: '#fff', border: '1px solid #e8eaed', borderRadius: 12, padding: 28, maxWidth: 560 }}>
        <div className="syne" style={{ fontSize: 16, marginBottom: 20 }}>Profiel</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[['Naam', 'Jan de Vries'], ['Email', 'jan@prospera.nl'], ['Bedrijf', 'Prospera BV']].map(([label, val]) => (
            <div key={label}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 6 }}>{label}</label>
              <input defaultValue={val} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e8eaed', borderRadius: 8, fontSize: 14, outline: 'none' }} />
            </div>
          ))}
          <button style={{ background: '#6366f1', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 20px', fontSize: 14, cursor: 'pointer', fontWeight: 500, alignSelf: 'flex-start', marginTop: 4 }}>
            Opslaan
          </button>
        </div>
      </div>
    </div>
  );
}
