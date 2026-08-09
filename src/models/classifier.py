import torch
import torch.nn as nn
import torch.nn.functional as F

class ConvBlock(nn.Module):
    def __init__(self, in_channels, out_channels):
        super().__init__()
        self.conv = nn.Sequential(
            nn.Conv2d(in_channels, out_channels, kernel_size=3, padding=1, bias=False),
            nn.BatchNorm2d(out_channels),
            nn.GELU(),
            nn.Conv2d(out_channels, out_channels, kernel_size=3, padding=1, bias=False),
            nn.BatchNorm2d(out_channels),
            nn.GELU()
        )
        self.shortcut = nn.Conv2d(in_channels, out_channels, kernel_size=1) if in_channels != out_channels else nn.Identity()

    def forward(self, x):
        return self.conv(x) + self.shortcut(x)

class MedConvNet(nn.Module):
    """
    Deep Convolutional Network (ResNet/ConvNeXt hybrid design)
    for high-precision medical diagnostic classification.
    """
    def __init__(self, num_classes=2, in_channels=3):
        super().__init__()
        self.stem = nn.Sequential(
            nn.Conv2d(in_channels, 32, kernel_size=4, stride=2, padding=1), # 112x112
            nn.BatchNorm2d(32),
            nn.GELU()
        )
        
        self.layer1 = ConvBlock(32, 64)   # 112x112
        self.pool1 = nn.MaxPool2d(2)      # 56x56
        
        self.layer2 = ConvBlock(64, 128)  # 56x56
        self.pool2 = nn.MaxPool2d(2)      # 28x28
        
        self.layer3 = ConvBlock(128, 256) # 28x28
        self.pool3 = nn.MaxPool2d(2)      # 14x14
        
        self.head_conv = nn.Conv2d(256, 512, kernel_size=3, padding=1)
        self.global_pool = nn.AdaptiveAvgPool2d((1, 1))
        
        self.classifier = nn.Sequential(
            nn.Flatten(),
            nn.Dropout(0.3),
            nn.Linear(512, 128),
            nn.GELU(),
            nn.Linear(128, num_classes)
        )

    def forward(self, x):
        x = self.stem(x)
        x = self.layer1(x)
        x = self.pool1(x)
        x = self.layer2(x)
        x = self.pool2(x)
        x = self.layer3(x)
        x = self.pool3(x)
        x = self.head_conv(x)
        x = self.global_pool(x)
        out = self.classifier(x)
        return out

    def get_target_layer(self):
        """Returns the final convolutional feature layer for Grad-CAM visualization."""
        return self.head_conv
