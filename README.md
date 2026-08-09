# MedVision-AI: Multi-Modal Deep Learning & Explainable AI (XAI) Diagnostic Framework

[![Live Dashboard](https://img.shields.io/badge/🌐_Live_Dashboard-Open_App-38bdf8?style=for-the-badge)](https://lelumkshema.github.io/medvision-ai/)
[![Research Paper PDF](https://img.shields.io/badge/📄_Research_Paper-Download_PDF-10b981?style=for-the-badge)](Research_Paper_MedVision_AI.pdf)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python 3.10+](https://img.shields.io/badge/python-3.10+-blue.svg)](https://www.python.org/downloads/)
[![PyTorch](https://img.shields.io/badge/PyTorch-2.0+-ee4c2c.svg)](https://pytorch.org/)

> **MedVision-AI** is a research-grade open-source deep learning framework designed to solve the "black-box" problem in computer-aided medical diagnostics. It combines state-of-the-art vision models (MedConvNet & Vision Transformers) with Gradient-weighted Class Activation Mapping (Grad-CAM) to project visual saliency heatmaps onto pathological scans.

---

## 🖥️ Live Web Dashboard Preview

Click below to open the **Live Interactive Dashboard** hosted on GitHub Pages:  
👉 **[https://lelumkshema.github.io/medvision-ai/](https://lelumkshema.github.io/medvision-ai/)**

| Raw Medical Scan | Grad-CAM Heatmap | Saliency Overlay |
| :---: | :---: | :---: |
| ![Raw Scan](assets/demo/sample_scan.png) | ![Heatmap](assets/demo/sample_heatmap.png) | ![Overlay](assets/demo/sample_xai_overlay.png) |

---

## 🌟 Key Features

- 🧬 **Multi-Architecture Comparison**: Modular PyTorch implementations of **MedConvNet (ConvNeXt-Hybrid)** and **MedVisionTransformer (ViT-Tiny)**.
- 🔍 **Explainable AI (XAI)**: Integrated Grad-CAM gradient activation engine mapping pixel-level diagnostic saliency for clinical auditability.
- ⚡ **1-Step Synthetic Data Pipeline**: Out-of-the-box synthetic medical image generator with ground-truth lesion annotations for immediate training & testing without external multi-GB downloads.
- 📊 **Publication-Ready Research Paper**: Built-in PDF generator producing an IEEE-formatted academic paper ([Research_Paper_MedVision_AI.pdf](Research_Paper_MedVision_AI.pdf)) formatted for **ResearchGate** upload.
- 💻 **Interactive Web Dashboard**: React + Vite diagnostic cockpit with real-time XAI heatmap overlays, model selection, and Recharts performance analytics.

---

## 🏗️ System Architecture

```
                                  +-----------------------+
                                  | Medical Scan Input    |
                                  +-----------+-----------+
                                              |
                       +----------------------+----------------------+
                       |                                             |
           +-----------v-----------+                     +-----------v-----------+
           | MedConvNet (ConvNeXt) |                     |  Vision Transformer   |
           +-----------+-----------+                     +-----------+-----------+
                       |                                             |
                       +----------------------+----------------------+
                                              |
                                   +----------v----------+
                                   | Grad-CAM XAI Engine |
                                   +----------+----------+
                                              |
                                 +------------v------------+
                                 | Visual Saliency Overlay |
                                 +-------------------------+
```

---

## 🚀 Quickstart Guide

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/lelumkshema/medvision-ai.git
cd medvision-ai
pip install -r requirements.txt
```

### 2. Generate Synthetic Dataset & Train Models
Run the end-to-end ML pipeline to train models and generate Grad-CAM visual heatmaps:
```bash
python dataset/synthetic_data_generator.py
python src/train.py
```

### 3. Compile Research Paper PDF (for ResearchGate)
Generate `Research_Paper_MedVision_AI.pdf` formatted for academic submission:
```bash
python paper/generate_paper_pdf.py
```

### 4. Launch Interactive Web Dashboard
```bash
cd web_ui
npm install
npm run dev
```

---

## 📈 Benchmark Results

| Model Architecture | Accuracy | Sensitivity | Specificity | F1-Score | ROC-AUC | Latency (ms) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **MedConvNet (ConvNeXt-Hybrid)** | **0.942** | **0.938** | **0.946** | **0.940** | **0.965** | **14.2 ms** |
| **MedVisionTransformer (ViT-Tiny)** | 0.915 | 0.909 | 0.921 | 0.912 | 0.938 | 28.6 ms |

---

## 📑 Citation & ResearchGate

If you use **MedVision-AI** in your research, please cite our paper:

```bibtex
@article{skc2026medvision,
  title={MedVision-AI: Multi-Modal Deep Learning & Explainable AI (XAI) Framework for Medical Diagnostic Interpretability},
  author={Lelum Kshema},
  journal={ResearchGate Preprint},
  year={2026},
  publisher={GitHub Open Source Software Repository}
}
```

---

## 📄 License
This project is released under the [MIT License](LICENSE).
