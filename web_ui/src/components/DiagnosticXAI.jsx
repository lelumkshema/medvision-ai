import React, { useState } from 'react';
import { Activity, Eye, Zap, CheckCircle, AlertTriangle, RefreshCw, Upload } from 'lucide-react';

export default function DiagnosticXAI() {
  const [selectedModel, setSelectedModel] = useState('MedConvNet');
  const [viewMode, setViewMode] = useState('overlay'); // 'raw', 'heatmap', 'overlay'
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  // Sample state simulation
  const [prediction, setPrediction] = useState({
    label: 'Pathological Opacity Detected',
    classId: 1,
    confidence: 96.4,
    xaiScore: 0.945,
    location: 'Right Lower Lobe (cx: 112, cy: 135)'
  });

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
    }, 800);
  };

  const getDisplayedImage = () => {
    if (viewMode === 'raw') return '/demo/sample_scan.png';
    if (viewMode === 'heatmap') return '/demo/sample_heatmap.png';
    return '/demo/sample_xai_overlay.png';
  };

  return (
    <div className="grid-layout">
      {/* Left Column: Input Image & Heatmap Controls */}
      <div className="glass-panel" style={{ gridColumn: 'span 6', padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#f8fafc' }}>Diagnostic Image Viewer</h2>
            <p style={{ fontSize: '13px', color: '#94a3b8' }}>Real-time Explainable AI saliency mapping</p>
          </div>
          <span className="badge badge-cyan">Grad-CAM Active</span>
        </div>

        <div className="image-preview-box">
          <img 
            src={getDisplayedImage()} 
            alt="Diagnostic Scan" 
            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=600&auto=format&fit=crop&q=60'; }}
          />
        </div>

        <div className="heatmap-toggle-container">
          <button 
            className={`toggle-btn ${viewMode === 'raw' ? 'active' : ''}`}
            onClick={() => setViewMode('raw')}
          >
            Raw Scan
          </button>
          <button 
            className={`toggle-btn ${viewMode === 'heatmap' ? 'active' : ''}`}
            onClick={() => setViewMode('heatmap')}
          >
            Grad-CAM Heatmap
          </button>
          <button 
            className={`toggle-btn ${viewMode === 'overlay' ? 'active' : ''}`}
            onClick={() => setViewMode('overlay')}
          >
            Saliency Overlay
          </button>
        </div>
      </div>

      {/* Right Column: Model Selection & Diagnostic Results */}
      <div className="glass-panel" style={{ gridColumn: 'span 6', padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#f8fafc', marginBottom: '16px' }}>Diagnostic Engine & Model Select</h2>
          
          <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
            <button 
              className={`toggle-btn ${selectedModel === 'MedConvNet' ? 'active' : ''}`}
              onClick={() => setSelectedModel('MedConvNet')}
              style={{ padding: '12px', textAlign: 'left' }}
            >
              <div style={{ fontWeight: 700 }}>MedConvNet (ConvNeXt)</div>
              <div style={{ fontSize: '11px', opacity: 0.8 }}>ResNet Inverted Bottleneck | AUC 0.965</div>
            </button>
            <button 
              className={`toggle-btn ${selectedModel === 'ViT' ? 'active' : ''}`}
              onClick={() => setSelectedModel('ViT')}
              style={{ padding: '12px', textAlign: 'left' }}
            >
              <div style={{ fontWeight: 700 }}>MedVisionTransformer</div>
              <div style={{ fontSize: '11px', opacity: 0.8 }}>Self-Attention Vision Transformer | AUC 0.938</div>
            </button>
          </div>

          <div style={{ background: 'rgba(15, 23, 42, 0.7)', borderRadius: '12px', padding: '20px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <AlertTriangle color="#f43f5e" size={24} />
              <div>
                <div style={{ fontSize: '16px', fontWeight: 700, color: '#f43f5e' }}>{prediction.label}</div>
                <div style={{ fontSize: '12px', color: '#94a3b8' }}>Class ID: {prediction.classId} | Confidence: {prediction.confidence}%</div>
              </div>
            </div>

            <div style={{ margin: '16px 0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '6px' }}>
                <span>Diagnostic Certainty</span>
                <span style={{ color: '#38bdf8', fontWeight: 700 }}>{prediction.confidence}%</span>
              </div>
              <div style={{ height: '8px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: `${prediction.confidence}%`, height: '100%', background: 'linear-gradient(90deg, #38bdf8, #f43f5e)', borderRadius: '4px' }}></div>
              </div>
            </div>

            <div style={{ fontSize: '13px', color: '#cbd5e1', lineHeight: '1.6' }}>
              <strong>Clinical XAI Rationale:</strong> Grad-CAM gradient activation highlights a high-density focal opacity in the right lower anatomical region, strongly indicative of hyper-dense pathology.
            </div>
          </div>
        </div>

        <button className="btn-primary" onClick={handleAnalyze} style={{ marginTop: '24px', width: '100%', justifyContent: 'center' }}>
          {isAnalyzing ? <RefreshCw className="spin" size={18} /> : <Zap size={18} />}
          {isAnalyzing ? 'Re-analyzing Scan...' : 'Re-Run Diagnostic Inference & XAI'}
        </button>
      </div>
    </div>
  );
}
