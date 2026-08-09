import torch
import torch.nn.functional as F
import numpy as np
from PIL import Image
import matplotlib
import matplotlib.cm as cm

class GradCAM:
    """
    Gradient-weighted Class Activation Mapping (Grad-CAM) generator
    for visual diagnostic interpretability in medical imaging.
    """
    def __init__(self, model, target_layer):
        self.model = model
        self.target_layer = target_layer
        self.gradients = None
        self.activations = None
        
        self._register_hooks()

    def _register_hooks(self):
        def forward_hook(module, input, output):
            self.activations = output.detach()

        def backward_hook(module, grad_input, grad_output):
            self.gradients = grad_output[0].detach()

        self.target_layer.register_forward_hook(forward_hook)
        self.target_layer.register_full_backward_hook(backward_hook)

    def generate_heatmap(self, input_tensor, target_class=None):
        self.model.eval()
        self.model.zero_grad()

        output = self.model(input_tensor)

        if target_class is None:
            target_class = output.argmax(dim=1).item()

        score = output[0, target_class]
        score.backward()

        # Compute weights via Global Average Pooling of gradients
        weights = torch.mean(self.gradients, dim=(2, 3), keepdim=True)
        
        # Weighted combination of forward activation maps
        cam = torch.sum(weights * self.activations, dim=1, keepdim=True)
        cam = F.relu(cam) # Apply ReLU to focus on features that positively contribute to class

        cam = F.interpolate(cam, size=(input_tensor.shape[2], input_tensor.shape[3]), mode='bilinear', align_corners=False)
        cam = cam.squeeze().cpu().numpy()

        # Normalize between 0 and 1
        if cam.max() > cam.min():
            cam = (cam - cam.min()) / (cam.max() - cam.min() + 1e-8)
        else:
            cam = np.zeros_like(cam)

        return cam, target_class, F.softmax(output, dim=1)[0].detach().cpu().numpy()

def overlay_heatmap(image_np, heatmap, alpha=0.4, colormap='jet'):
    """
    Overlays a Grad-CAM heatmap onto the original medical image.
    """
    import matplotlib.pyplot as plt
    try:
        cmap = matplotlib.colormaps[colormap]
    except Exception:
        cmap = plt.get_cmap(colormap)
        
    heatmap_colored = cmap(heatmap)[:, :, :3] # Extract RGB channels
    heatmap_colored = (heatmap_colored * 255).astype(np.uint8)

    if image_np.shape[2] == 1:
        image_np = np.repeat(image_np, 3, axis=2)

    overlay = (alpha * heatmap_colored + (1 - alpha) * image_np).astype(np.uint8)
    return overlay, heatmap_colored
