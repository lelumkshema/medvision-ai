import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
import json

def generate_synthetic_medical_images(output_dir="dataset/samples", num_samples=100, image_size=(224, 224), seed=42):
    """
    Generates synthetic medical scan images (simulating chest X-rays / dermatological scans)
    with ground truth lesion/opacity region annotations for XAI benchmarking.
    """
    np.random.seed(seed)
    
    os.makedirs(os.path.join(output_dir, "normal"), exist_ok=True)
    os.makedirs(os.path.join(output_dir, "pathology"), exist_ok=True)
    
    metadata = []
    
    for i in range(num_samples):
        # Base background noise resembling tissue/bone density
        base = np.random.normal(loc=120, scale=25, size=image_size).astype(np.float32)
        
        # Add smooth structural gradients (simulating ribcage or tissue boundaries)
        x = np.linspace(-1, 1, image_size[1])
        y = np.linspace(-1, 1, image_size[0])
        xx, yy = np.meshgrid(x, y)
        gradient = 40 * np.exp(-(xx**2 + yy**2))
        img_array = base + gradient
        
        is_pathological = (i >= num_samples // 2)
        lesion_mask = np.zeros(image_size, dtype=np.uint8)
        lesion_coords = None
        
        if is_pathological:
            # Insert synthetic hyper-dense focal opacity / lesion
            cx = np.random.randint(60, 160)
            cy = np.random.randint(60, 160)
            radius = np.random.randint(15, 35)
            
            dist = np.sqrt((xx * 112 + 112 - cx)**2 + (yy * 112 + 112 - cy)**2)
            lesion = 80 * np.exp(-(dist**2) / (2 * (radius**2)))
            img_array += lesion
            
            lesion_mask[dist <= radius] = 255
            lesion_coords = {"cx": cx, "cy": cy, "radius": radius}
            label = "pathology"
            class_id = 1
        else:
            label = "normal"
            class_id = 0
            
        img_array = np.clip(img_array, 0, 255).astype(np.uint8)
        
        # Convert to RGB image
        img = Image.fromarray(img_array).convert("RGB")
        # Apply slight Gaussian blur to make texture organic
        img = img.filter(ImageFilter.GaussianBlur(radius=1.2))
        
        filename = f"sample_{i:04d}_{label}.png"
        filepath = os.path.join(output_dir, label, filename)
        img.save(filepath)
        
        metadata.append({
            "id": i,
            "filename": filename,
            "filepath": filepath,
            "label": label,
            "class_id": class_id,
            "lesion_coords": lesion_coords
        })
        
    metadata_path = os.path.join(output_dir, "metadata.json")
    with open(metadata_path, "w") as f:
        json.dump(metadata, f, indent=2)
        
    print(f"[Dataset Generator] Successfully created {num_samples} synthetic medical images in '{output_dir}'.")
    return metadata_path

if __name__ == "__main__":
    generate_synthetic_medical_images()
