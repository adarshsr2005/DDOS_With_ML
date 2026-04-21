export default function StatCard({ label, value, color }) {
  return (
    <div style={{
      background: '#f8fafc', border: '0.5px solid #e2e8f0',
      borderRadius: 8, padding: '16px 20px'
    }}>
      <div style={{ fontSize: 12, color: '#64748b', marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 28, fontWeight: 600, color }}>{value}</div>
    </div>
  );
}