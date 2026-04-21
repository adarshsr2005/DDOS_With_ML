export default function LogTable({ logs }) {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
      <thead>
        <tr style={{ background: '#f1f5f9' }}>
          {['Time', 'Label', 'Confidence', 'Bytes/s', 'SYN Flags', 'Status'].map(h => (
            <th key={h} style={{ padding: '8px 12px', textAlign: 'left',
              fontWeight: 500, border: '0.5px solid #e2e8f0' }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {logs.map(log => (
          <tr key={log.id} style={{ background: log.is_attack ? '#fff1f2' : 'white' }}>
            <td style={{ padding: '7px 12px', border: '0.5px solid #f1f5f9' }}>
              {new Date(log.timestamp).toLocaleTimeString()}
            </td>
            <td style={{ padding: '7px 12px', border: '0.5px solid #f1f5f9',
              fontWeight: 600, color: log.is_attack ? '#b91c1c' : '#065f46' }}>
              {log.label}
            </td>
            <td style={{ padding: '7px 12px', border: '0.5px solid #f1f5f9' }}>
              {(log.confidence * 100).toFixed(1)}%
            </td>
            <td style={{ padding: '7px 12px', border: '0.5px solid #f1f5f9' }}>
              {Number(log.flow_bytes).toFixed(0)}
            </td>
            <td style={{ padding: '7px 12px', border: '0.5px solid #f1f5f9' }}>
              {Number(log.syn_flags).toFixed(0)}
            </td>
            <td style={{ padding: '7px 12px', border: '0.5px solid #f1f5f9' }}>
              <span style={{
                background: log.is_attack ? '#fee2e2' : '#dcfce7',
                color:      log.is_attack ? '#991b1b' : '#166534',
                padding: '2px 8px', borderRadius: 4, fontSize: 11
              }}>
                {log.is_attack ? 'ATTACK' : 'BENIGN'}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}