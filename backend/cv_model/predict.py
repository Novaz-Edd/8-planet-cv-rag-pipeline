from ultralytics import YOLO
import os
import sys

def test_planet_ai(image_path):
    # 1. Locate your trained brain (best.pt)
    current_dir = os.path.dirname(os.path.abspath(__file__))
    model_path = os.path.join(current_dir, 'weights', 'solar_run_1', 'weights', 'best.pt')
    
    print("Waking up the trained AI...")
    model = YOLO(model_path)

    # 2. Ask the AI to look at the new image
    print(f"Analyzing: {image_path}...\n")
    results = model.predict(source=image_path, verbose=False)

    # 3. Extract the answer
    names_dict = results[0].names
    probs = results[0].probs.data.tolist()
    
    # Find the highest score
    highest_prob_index = probs.index(max(probs))
    predicted_planet = names_dict[highest_prob_index]
    confidence = max(probs) * 100

    # 4. Print the final result like a pro
    print("=" * 40)
    print(f"🎯 AI PREDICTION: {predicted_planet.upper()}")
    print(f"📊 CONFIDENCE:    {confidence:.2f}%")
    print("=" * 40)

if __name__ == '__main__':
    # Grab the image path from the terminal command
    if len(sys.argv) < 2:
        print("Please provide an image path! Example: python predict.py my_image.jpg")
    else:
        test_planet_ai(sys.argv[1])