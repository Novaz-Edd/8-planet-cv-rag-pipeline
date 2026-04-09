from ultralytics import YOLO
import os

def train_planet_model():
    # 1. Load the pre-trained YOLOv8 nano classification model
    print("Loading YOLOv8n-cls model...")
    model = YOLO('yolov8n-cls.pt')

    # 2. Define the exact path to your dataset
    current_dir = os.path.dirname(os.path.abspath(__file__))
    dataset_path = os.path.join(current_dir, 'dataset')

    # 3. Start the training process
    print(f"Starting training on dataset at: {dataset_path}")
    results = model.train(
        data=dataset_path,
        epochs=20,          # The AI will read the dataset 20 times
        imgsz=224,          # Resizes all images to standard 224x224
        batch=16,           # Processes 16 images at a time
        device='cpu',       # Forces CPU since we are on your laptop
        project=os.path.join(current_dir, 'weights'),  # Save location
        name='solar_run_1'  # Folder name for this specific test
    )

    print("Training complete! Weights saved in backend/cv_model/weights/solar_run_1/")

if __name__ == '__main__':
    train_planet_model()