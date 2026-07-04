import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';

const styles = {
  container: {
    backgroundColor: '#0a0e17',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: 'system-ui, sans-serif',
    color: '#e0e6f0',
  },
  title: {
    fontSize: 72,
    fontWeight: 800,
    color: '#00d4aa',
    textShadow: '0 0 40px rgba(0,212,170,0.3)',
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 32,
    color: '#88a9c4',
    marginBottom: 40,
  },
  badge: {
    padding: '8px 20px',
    borderRadius: 30,
    border: '1px solid rgba(0,212,170,0.3)',
    color: '#00d4aa',
    fontSize: 18,
    marginBottom: 30,
  },
  question: {
    fontSize: 26,
    maxWidth: 800,
    textAlign: 'center',
    opacity: 0.85,
    lineHeight: 1.5,
  },
  code: {
    background: 'rgba(0,212,170,0.1)',
    padding: '2px 8px',
    borderRadius: 4,
    fontFamily: 'monospace',
    color: '#00d4aa',
  },
};

export const Scene1 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const opacity1 = Math.min(1, t / 0.8);
  const opacity2 = Math.min(1, Math.max(0, (t - 0.5) / 0.8));
  const opacity3 = Math.min(1, Math.max(0, (t - 1.5) / 0.8));

  return (
    <AbsoluteFill style={styles.container}>
      <div style={{ opacity: opacity1 }}>
        <div style={styles.badge}>⚡ Built with DeepSeek V4 Flash</div>
      </div>
      <h1 style={{ ...styles.title, opacity: opacity2 }}>Claude Command Architecture</h1>
      <p style={{ ...styles.subtitle, opacity: opacity2 }}>📋 Claude AI Architect Exam — Interactive Demo</p>
      <div style={{ opacity: opacity3 }}>
        <p style={styles.question}>
          <strong style={{ color: '#00d4aa' }}>Question:</strong> Where should a custom{' '}
          <span style={styles.code}>/review</span> slash command file be created so it is
          inherited by every developer who clones the repository?
        </p>
      </div>
    </AbsoluteFill>
  );
};
