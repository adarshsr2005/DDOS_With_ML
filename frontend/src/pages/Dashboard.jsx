import { useState, useEffect, useCallback } from 'react';
import StatCard    from '../components/StatCard';
import AlertBanner from '../components/AlertBanner';
import LogTable    from '../components/LogTable';
import * as api   from '../services/api';

function makeSample(forceAttack) {
  return forceAttack
    ? { flowDuration: 500, totalFwdPackets: 8000, totalBackwardPackets: 5,
        totalLengthFwdPackets: 600000, fwdPacketLengthMean: 70,
        flowBytesPerSec: 950000, flowPacketsPerSec: 18000, flowIatMean: 0.05,
        synFlagCount: 280, rstFlagCount: 4, ackFlagCount: 8,
        averagePacketSize: 65, avgFwdSegmentSize: 65 }
    : { flowDuration: 80000, totalFwdPackets: 25, totalBackwardPackets: 18,
        totalLengthFwdPackets: 6000, fwdPacketLengthMean: 480,
        flowBytesPerSec: 3500, flowPacketsPerSec: 35, flowIatMean: 1200,
        synFlagCount: 1, rstFlagCount: 0, ackFlagCount: 22,
        averagePacketSize: 490, avgFwdSegmentSize: 490 };
}

export default function Dashboard() {
  const [logs,  setLogs]  = useState([]);
  const [stats, setStats] = useState({ total: 0, attacks: 0, benign: 0 });
  const [alert, setAlert] = useState(null);

  const refresh = useCallback(async () => {
    const [logsData, statsData] = await Promise.all([api.getLogs(), api.getStats()]);
    setLogs(logsData);
    setStats(statsData);
  }, []);

  const sendSample = useCallback(async () => {
    const isAttack = Math.random() < 0.3;
    const result   = await api.analyze(makeSample(isAttack));
    if (result.is_attack)
      setAlert(`DoS DETECTED — confidence ${(result.confidence * 100).toFixed(1)}%`);
    refresh();
  }, [refresh]);

  useEffect(() => {
    refresh();
    const id = setInterval(sendSample, 3000);
    return () => clearInterval(id);
  }, [sendSample, refresh]);

  return (
    <div style={{ padding: 24, maxWidth: 960, margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1 style={{ fontSize: 22, marginBottom: 8 }}>DoS Detection Dashboard</h1>
      <AlertBanner message={alert} onClose={() => setAlert(null)} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 24 }}>
        <StatCard label="Total flows"  value={stats.total}   color="#1e40af" />
        <StatCard label="Attacks"      value={stats.attacks} color="#991b1b" />
        <StatCard label="Benign"       value={stats.benign}  color="#065f46" />
      </div>
      <LogTable logs={logs} />
    </div>
  );
}