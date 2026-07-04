import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';

const styles = {
  container: {
    backgroundColor: '#0a0e17',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: 'system-ui, sans-serif',
    color: '#e0e6f0',
  },
  title: {
    fontSize: 60,
    fontWeight: 700,
    color: '#00d4aa',
    marginBottom: 30,
  },
  icon: {
    fontSize: 48,
    marginBottom: 20,
  },
  pathBox: {
    background: 'rgba(0,212,170,0.05)',
    border: '1px solid rgba(0,212,170,0.2)',
    borderRadius: 12,
    padding: '20px 30px',
    fontFamily: 'monospace',
    fontSize: 20,
    marginBottom: 30,
    textAlign: 'left',
  },
  pillar: {
    background: 'rgba(13,27,42,0.8)',
    border: '1px solid rgba(0,212,170,0.2)',
    borderRadius: 16,
    padding: '24px 20px',
    width: 260,
    textAlign: 'center',
    backdropFilter: 'blur(10px)',
  },
  pillarIcon: {
    fontSize: 42,
    marginBottom: 12,
  },
  pillarTitle: {
    fontSize: 22,
    color: '#00d4aa',
    fontWeight: 600,
    marginBottom: 8,
  },
  pillarText: {
    fontSize: 15,
    opacity: 0.8,
  },
};

export const Scene3 = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const opacity = Math.min(1, t / 0.8);
  const pillarDelay = Math.min(1, Math.max(0, (t - 1) / 0.6));

  return (
    <AbsoluteFill style={styles.container}>
      <div style={{ opacity, transform: `translateY(${20 * (1 - opacity)}px)` }}>
        <div style={styles.icon}>🛡️</div>
        <h2 style={styles.title}>The Resilient Architecture</h2>
        <p style={{ fontSize: 22, marginBottom: 20, opacity: 0.9 }}>
          Command files live in the <strong style={{ color: '#00d4aa' }}>project's tracked directory</strong>:
        </p>
        <div style={styles.pathBox}>
          <span style={{ color: '#00d4aa' }}># ✅ Project-tracked (inherited by all)</span><br/>
          .claude/commands/review.js
        </div>
        <div style={{
          display: 'flex',
          gap: 20,
          justifyContent: 'center',
          flexWrap: 'wrap',
          opacity: pillarDelay,
          transform: `translateY(${20 * (1 - pillarDelay)}px)`,
        }}>
          <div style={styles.pillar}>
            <div style={styles.pillarIcon}>📂</div>
            <div style={styles.pillarTitle}>Git-Tracked</div>
            <p style={styles.pillarText}>Committed with git add, distributed via git push/pull</p>
          </div>
          <div style={styles.pillar}>
            <div style={styles.pillarIcon}>👥</div>
            <div style={styles.pillarTitle}>Auto-Inherited</div>
            <p style={styles.pillarText}>Zero setup — commands available on clone/pull</p>
          </div>
          <div style={styles.pillar}>
            <div style={styles.pillarIcon}>🔒</div>
            <div style={styles.pillarTitle}>Single Source of Truth</div>
            <p style={styles.pillarText}>No drift, consistent reviews across the team</p>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
