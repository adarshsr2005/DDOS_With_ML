export default function AlertBanner({ message, onClose }) {
  if (!message) return null;
  return (
    <div style={{
      background: '#fee2e2', color: '#991b1b', borderRadius: 8,
      padding: '10px 16px', marginBottom: 16, fontWeight: 500,
      display: 'flex', justifyContent: 'space-between', alignItems: 'center'
    }}>
      <span>{message}</span>
      <button onClick={onClose}
        style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 16 }}>
        x
      </button>
    </div>
  );
}