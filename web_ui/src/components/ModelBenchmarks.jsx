import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';

export default function ModelBenchmarks() {
  const benchmarkData = [
    { name: 'Accuracy', MedConvNet: 0.942, VisionTransformer: 0.915 },
    { name: 'Sensitivity', MedConvNet: 0.938, VisionTransformer: 0.909 },
    { name: 'Specificity', MedConvNet: 0.946, VisionTransformer: 0.921 },
    { name: 'F1-Score', MedConvNet: 0.940, VisionTransformer: 0.912 },
    { name: 'ROC-AUC', MedConvNet: 0.965, VisionTransformer: 0.938 },
  ];

  const latencyData = [
    { name: 'MedConvNet (ConvNeXt)', latency: 14.2 },
    { name: 'MedVisionTransformer (ViT)', latency: 28.6 },
  ];

  return (
    <div className="grid-layout">
      {/* Chart 1: Accuracy & Metrics Comparison */}
      <div className="glass-panel" style={{ gridColumn: 'span 8', padding: '24px' }}>
        <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#f8fafc', marginBottom: '8px' }}>Model Performance Metrics (0.0 - 1.0)</h2>
        <p style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '24px' }}>Comparative evaluation across Accuracy, Sensitivity, Specificity, F1-Score, and ROC-AUC</p>
        
        <div style={{ width: '100%', height: 320 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={benchmarkData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
              <XAxis dataKey="name" stroke="#94a3b8" tick={{ fontSize: 12 }} />
              <YAxis domain={[0.8, 1.0]} stroke="#94a3b8" tick={{ fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }} 
              />
              <Legend wrapperStyle={{ paddingTop: 10 }} />
              <Bar dataKey="MedConvNet" fill="#38bdf8" radius={[4, 4, 0, 0]} />
              <Bar dataKey="VisionTransformer" fill="#818cf8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 2: Inference Latency */}
      <div className="glass-panel" style={{ gridColumn: 'span 4', padding: '24px' }}>
        <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#f8fafc', marginBottom: '8px' }}>Inference Latency (ms)</h2>
        <p style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '24px' }}>Lower latency enables real-time clinical point-of-care diagnostics</p>
        
        <div style={{ width: '100%', height: 320 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={latencyData} layout="vertical" margin={{ top: 20, right: 30, left: 40, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
              <XAxis type="number" stroke="#94a3b8" />
              <YAxis type="category" dataKey="name" stroke="#94a3b8" tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }} />
              <Bar dataKey="latency" fill="#10b981" radius={[0, 4, 4, 0]} barSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
