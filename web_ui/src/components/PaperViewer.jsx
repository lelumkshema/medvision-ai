import React, { useState } from 'react';
import { FileText, Download, Copy, Check, ExternalLink } from 'lucide-react';

export default function PaperViewer() {
  const [copied, setCopied] = useState(false);

  const bibtex = `@article{skc2026medvision,
  title={MedVision-AI: Multi-Modal Deep Learning & Explainable AI (XAI) Framework for Medical Diagnostic Interpretability},
  author={Lelum Kshema},
  journal={ResearchGate Preprint},
  year={2026},
  publisher={GitHub Open Source Software Repository}
}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(bibtex);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid-layout">
      <div className="glass-panel" style={{ gridColumn: 'span 8', padding: '28px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#f8fafc', marginBottom: '6px' }}>
              MedVision-AI: Multi-Modal Deep Learning & Explainable AI (XAI) Framework
            </h2>
            <p style={{ fontSize: '13px', color: '#38bdf8', fontWeight: 600 }}>
              Published for ResearchGate Preprint & IEEE Conference Format
            </p>
          </div>
          <a 
            href="/Research_Paper_MedVision_AI.pdf" 
            download="Research_Paper_MedVision_AI.pdf"
            className="btn-primary"
            style={{ textDecoration: 'none' }}
          >
            <Download size={16} /> Download PDF Paper
          </a>
        </div>

        <div style={{ background: 'rgba(15, 23, 42, 0.6)', padding: '20px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.08)', marginBottom: '24px' }}>
          <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#f8fafc', marginBottom: '8px' }}>Abstract</h3>
          <p style={{ fontSize: '13.5px', color: '#cbd5e1', lineHeight: '1.7', textAlign: 'justify' }}>
            Deep neural networks have achieved diagnostic parity with medical specialists across multiple clinical imaging domains. However, the black-box nature of deep learning models impedes clinical adoption due to mistrust and lack of auditability. In this paper, we propose <strong>MedVision-AI</strong>, an open-source research framework that integrates state-of-the-art vision architectures—specifically a hybrid Convolutional Neural Network (MedConvNet) and a Vision Transformer (MedVisionTransformer)—with Explainable AI (XAI) interpretability mechanisms...
          </p>
        </div>

        <div style={{ display: 'flex', gap: '16px' }}>
          <div style={{ flex: 1, background: 'rgba(15, 23, 42, 0.4)', padding: '16px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Target Repository</div>
            <div style={{ fontSize: '14px', fontWeight: 700, color: '#f8fafc', marginTop: '4px' }}>ResearchGate Preprint</div>
          </div>
          <div style={{ flex: 1, background: 'rgba(15, 23, 42, 0.4)', padding: '16px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Code Repository</div>
            <div style={{ fontSize: '14px', fontWeight: 700, color: '#f8fafc', marginTop: '4px' }}>GitHub Open Source</div>
          </div>
          <div style={{ flex: 1, background: 'rgba(15, 23, 42, 0.4)', padding: '16px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Primary License</div>
            <div style={{ fontSize: '14px', fontWeight: 700, color: '#10b981', marginTop: '4px' }}>MIT Open Source</div>
          </div>
        </div>
      </div>

      <div className="glass-panel" style={{ gridColumn: 'span 4', padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#f8fafc' }}>BibTeX Citation</h3>
          <button 
            onClick={handleCopy}
            style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(56, 189, 248, 0.15)', border: '1px solid rgba(56, 189, 248, 0.3)', color: '#38bdf8', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: 600 }}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Copied!' : 'Copy BibTeX'}
          </button>
        </div>

        <pre style={{ background: '#090d16', padding: '16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)', fontSize: '11.5px', color: '#94a3b8', overflowX: 'auto', lineHeight: '1.5' }}>
          {bibtex}
        </pre>
      </div>
    </div>
  );
}
