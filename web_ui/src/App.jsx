import React, { useState } from 'react';
import { Activity, BarChart2, FileText, Github, Share2 } from 'lucide-react';
import DiagnosticXAI from './components/DiagnosticXAI';
import ModelBenchmarks from './components/ModelBenchmarks';
import PaperViewer from './components/PaperViewer';

export default function App() {
  const [activeTab, setActiveTab] = useState('diagnostics');

  return (
    <div className="dashboard-container">
      {/* Top Header Bar */}
      <header className="glass-panel header-bar">
        <div className="brand-title">
          <Activity color="#38bdf8" size={30} />
          <span>MedVision-AI</span>
          <span className="badge badge-cyan">Research Framework</span>
        </div>

        <nav className="nav-tabs">
          <button 
            className={`tab-btn ${activeTab === 'diagnostics' ? 'active' : ''}`}
            onClick={() => setActiveTab('diagnostics')}
          >
            <Activity size={16} /> Live XAI Diagnostics
          </button>
          <button 
            className={`tab-btn ${activeTab === 'benchmarks' ? 'active' : ''}`}
            onClick={() => setActiveTab('benchmarks')}
          >
            <BarChart2 size={16} /> Research Benchmarks
          </button>
          <button 
            className={`tab-btn ${activeTab === 'paper' ? 'active' : ''}`}
            onClick={() => setActiveTab('paper')}
          >
            <FileText size={16} /> Paper & ResearchGate
          </button>
        </nav>
      </header>

      {/* Dynamic Tab Content */}
      <main>
        {activeTab === 'diagnostics' && <DiagnosticXAI />}
        {activeTab === 'benchmarks' && <ModelBenchmarks />}
        {activeTab === 'paper' && <PaperViewer />}
      </main>
    </div>
  );
}
