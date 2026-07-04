import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';

const styles = {
  container: {
    backgroundColor: '#0a0e17',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: 'system-ui, sans-serif',
    color: '#e0e6f0',
    padding: 40,
  },
  title: {
    fontSize: 52,
    fontWeight: 700,
    color: '#00d4aa',
    marginBottom: 40,
  },
  table: {
    width: '90%',
    maxWidth: 900,
    borderCollapse: 'collapse',
    fontSize: 20,
  },
  th: {
    background: 'rgba(0,212,170,0.15)',
    color: '#00d4aa',
    padding: '14px 18px',
    fontWeight: 600,
    textAlign: 'left',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
  },
  td: {
    padding: '12px 18px',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
  },
  naiveColor: { color: '#e94560' },
  resColor: { color: '#00d4aa' },
};

const metrics = [
  { label: '👥 Team Consistency Rate', naive: 42, resilient: 100, suffix: '%' },
  { label: '⏱️ Setup Time (min)', naive: 15, resilient: 0, suffix: '' },
  { label: '📉 Config Drift Score', naive: 4, resilient: 0, suffix: '' },
  { label: '🛡️ Destructive Actions Blocked', naive: 15, resilient: 95, suffix: '%' },
  { label: '⚡ Success Rate', naive: 38, resilient: 98, suffix: '%' },
  { label: '💵 Tokens Wasted', naive: 4500, resilient: 1200, suffix: '' },
];

function AnimatedMetric({ target, suffix, frame }) {
  const startFrame = 10;
  const animFrame = Math.max(0, frame - startFrame);
  const val = interpolate(animFrame, [0, 60], [0, target], {
    extrapolateRight: 'clamp',
  });
  return <>{Math.round(val)}{suffix}</>;
}

export const Scene4 = () => {
  const frame = useCurrentFrame();
  const fadeIn = Math.min(1, frame / 30);

  return (
    <AbsoluteFill style={styles.container}>
      <h2 style={{ ...styles.title, opacity: fadeIn }}>📊 Quantitative Comparison</h2>
      <table style={{ ...styles.table, opacity: fadeIn }}>
        <thead>
          <tr>
            <th style={styles.th}>Metric</th>
            <th style={styles.th}>Naive ❌</th>
            <th style={styles.th}>Resilient ✅</th>
          </tr>
        </thead>
        <tbody>
          {metrics.map((m, i) => (
            <tr key={i}>
              <td style={styles.td}>{m.label}</td>
              <td style={{ ...styles.td, ...styles.naiveColor }}>
                <AnimatedMetric target={m.naive} suffix={m.suffix} frame={frame - i * 5} />
              </td>
              <td style={{ ...styles.td, ...styles.resColor }}>
                <AnimatedMetric target={m.resilient} suffix={m.suffix} frame={frame - i * 5} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AbsoluteFill>
  );
};
