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
    color: '#e94560',
    marginBottom: 30,
  },
  warning: {
    fontSize: 48,
    marginBottom: 20,
  },
  pathBox: {
    background: 'rgba(233,69,96,0.05)',
    border: '1px solid rgba(233,69,96,0.2)',
    borderRadius: 12,
    padding: '20px 30px',
    fontFamily: 'monospace',
    fontSize: 20,
    marginBottom: 30,
    textAlign: 'left',
  },
  card: {
    background: 'rgba(233,69,96,0.06)',
    borderRadius: 12,
    padding: '20px',
    border: '1px solid rgba(233,69,96,0.15)',
    width: 250,
  },
  cardTitle: {
    fontSize: 22,
    color: '#e94560',
    fontWeight: 600,
    marginBottom: 10,
  },
  cardText: {
    fontSize: 16,
    opacity: 0.8,
  },
};

export const Scene2 = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;

  const opacity = Math.min(1, t / 0.8);
  const titleY = Math.max(0, 20 * (1 - Math.min(1, t / 0.6)));
  const warningFlash = t > 4 && t < 4.5 ? 0.6 : 0;

  return (
    <AbsoluteFill style={styles.container}>
      <div style={{
        position: 'absolute', inset: 0,
        background: `rgba(233,69,96,${warningFlash})`,
        pointerEvents: 'none',
      }} />
      <div style={{ opacity, transform: `translateY(${titleY}px)` }}>
        <div style={styles.warning}>❌</div>
        <h2 style={styles.title}>The Naive Approach</h2>
        <p style={{ fontSize: 22, marginBottom: 20, opacity: 0.9 }}>
          User-local command file <strong style={{ color: '#e94560' }}>not inherited</strong> by the team:
        </p>
        <div style={styles.pathBox}>
          <span style={{ color: '#88a9c4' }}># ❌ User-local (NOT inherited)</span><br/>
          ~/.claude/commands/review.js
        </div>
        <div style={{ display: 'flex', gap: 20, justifyContent: 'center', flexWrap: 'wrap' }}>
          <div style={styles.card}>
            <div style={{ fontSize: 36, marginBottom: 10 }}>🚫</div>
            <div style={styles.cardTitle}>Not Tracked</div>
            <p style={styles.cardText}>Outside the repo — never pushed to origin</p>
          </div>
          <div style={styles.card}>
            <div style={{ fontSize: 36, marginBottom: 10 }}>🔄</div>
            <div style={styles.cardTitle}>Config Drift</div>
            <p style={styles.cardText}>Each dev maintains their own copy</p>
          </div>
          <div style={styles.card}>
            <div style={{ fontSize: 36, marginBottom: 10 }}>⏱️</div>
            <div style={styles.cardTitle}>Wasted Time</div>
            <p style={styles.cardText}>10-25 min manual setup per developer</p>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
