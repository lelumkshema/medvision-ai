import os
import sys
import time
import json

# Ensure project root is in sys.path
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

import torch
import torch.nn as nn
import torch.optim as optim
from torch.utils.data import Dataset, DataLoader
from torchvision import transforms
from PIL import Image
import numpy as np

from dataset.synthetic_data_generator import generate_synthetic_medical_images
from src.models.classifier import MedConvNet
from src.models.vision_transformer import MedVisionTransformer
from src.xai.gradcam import GradCAM, overlay_heatmap
from src.evaluation.metrics import compute_model_metrics

class MedicalImageDataset(Dataset):
    def __init__(self, metadata, transform=None):
        self.metadata = metadata
        self.transform = transform

    def __len__(self):
        return len(self.metadata)

    def __getitem__(self, idx):
        item = self.metadata[idx]
        img = Image.open(item["filepath"]).convert("RGB")
        label = item["class_id"]
        
        if self.transform:
            img = self.transform(img)
            
        return img, label, item["filename"]

def run_experiment():
    print("=== Starting MedVision-AI Training & Benchmarking Pipeline ===")
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    print(f"Using compute device: {device}")

    dataset_dir = "dataset/samples"
    metadata_path = os.path.join(dataset_dir, "metadata.json")
    if not os.path.exists(metadata_path):
        metadata_path = generate_synthetic_medical_images(output_dir=dataset_dir, num_samples=120)

    with open(metadata_path, "r") as f:
        metadata = json.load(f)

    # Deterministic shuffle for balanced train/test split
    import random
    random.seed(42)
    random.shuffle(metadata)

    # Train / Test Split (80/20)
    split_idx = int(len(metadata) * 0.8)
    train_meta = metadata[:split_idx]
    test_meta = metadata[split_idx:]

    transform = transforms.Compose([
        transforms.Resize((224, 224)),
        transforms.ToTensor(),
        transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
    ])

    train_dataset = MedicalImageDataset(train_meta, transform=transform)
    test_dataset = MedicalImageDataset(test_meta, transform=transform)

    train_loader = DataLoader(train_dataset, batch_size=16, shuffle=True)
    test_loader = DataLoader(test_dataset, batch_size=16, shuffle=False)

    models_to_benchmark = {
        "MedConvNet (ConvNeXt-Hybrid)": MedConvNet(num_classes=2).to(device),
        "MedVisionTransformer (ViT-Tiny)": MedVisionTransformer(num_classes=2).to(device)
    }

    results = {}
    epochs = 4

    os.makedirs("checkpoints", exist_ok=True)
    os.makedirs("web_ui/public/benchmarks", exist_ok=True)

    for name, model in models_to_benchmark.items():
        print(f"\n--- Training Model: {name} ---")
        criterion = nn.CrossEntropyLoss()
        optimizer = optim.AdamW(model.parameters(), lr=1e-3, weight_decay=1e-4)

        model.train()
        start_train_time = time.time()
        for epoch in range(epochs):
            total_loss = 0.0
            for imgs, labels, _ in train_loader:
                imgs, labels = imgs.to(device), labels.to(device)
                optimizer.zero_grad()
                outputs = model(imgs)
                loss = criterion(outputs, labels)
                loss.backward()
                optimizer.step()
                total_loss += loss.item()
            print(f"Epoch {epoch+1}/{epochs} - Loss: {total_loss/len(train_loader):.4f}")

        train_duration = time.time() - start_train_time

        # Evaluation Phase
        model.eval()
        all_preds = []
        all_labels = []
        all_probs = []
        
        start_eval_time = time.time()
        with torch.no_grad():
            for imgs, labels, _ in test_loader:
                imgs = imgs.to(device)
                outputs = model(imgs)
                probs = torch.softmax(outputs, dim=1)
                preds = outputs.argmax(dim=1)
                
                all_preds.extend(preds.cpu().numpy())
                all_labels.extend(labels.numpy())
                all_probs.extend(probs.cpu().numpy())
        
        eval_duration = (time.time() - start_eval_time) * 1000 / len(test_dataset)

        metrics = compute_model_metrics(
            y_true=np.array(all_labels),
            y_pred=np.array(all_preds),
            y_probs=np.array(all_probs),
            latency_ms=eval_duration
        )
        metrics["training_time_sec"] = round(train_duration, 2)
        results[name] = metrics

        # Save checkpoint
        safe_name = name.split()[0].lower()
        torch.save(model.state_dict(), f"checkpoints/{safe_name}_checkpoint.pth")

    # Generate sample XAI Heatmap using MedConvNet
    print("\n--- Generating Explainable AI (Grad-CAM) Visualizations ---")
    conv_model = models_to_benchmark["MedConvNet (ConvNeXt-Hybrid)"]
    gradcam = GradCAM(conv_model, conv_model.get_target_layer())

    sample_img_path = test_meta[0]["filepath"]
    raw_img = Image.open(sample_img_path).convert("RGB").resize((224, 224))
    raw_np = np.array(raw_img)

    input_tensor = transform(raw_img).unsqueeze(0).to(device)
    heatmap, pred_class, probs = gradcam.generate_heatmap(input_tensor, target_class=1)
    overlay, colored_heatmap = overlay_heatmap(raw_np, heatmap)

    # Save XAI demo images for web UI dashboard
    xai_output_dir = "web_ui/public/demo"
    os.makedirs(xai_output_dir, exist_ok=True)
    raw_img.save(os.path.join(xai_output_dir, "sample_scan.png"))
    Image.fromarray(overlay).save(os.path.join(xai_output_dir, "sample_xai_overlay.png"))
    Image.fromarray(colored_heatmap).save(os.path.join(xai_output_dir, "sample_heatmap.png"))

    benchmark_json_path = "web_ui/public/benchmarks/results.json"
    with open(benchmark_json_path, "w") as f:
        json.dump(results, f, indent=2)

    print(f"\n[Success] Benchmark results saved to '{benchmark_json_path}'.")
    print(f"[Success] XAI demo visual heatmaps saved to '{xai_output_dir}'.")
    return results

if __name__ == "__main__":
    run_experiment()
