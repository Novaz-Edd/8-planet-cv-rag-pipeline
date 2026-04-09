from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from ultralytics import YOLO
import shutil
import os

app = FastAPI(title="Solar System CV-RAG API")

# Allow the React frontend to talk to this server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, this would be your React app's URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 1. Load the trained AI model on startup
# (Make sure this path matches where your best.pt actually is!)
current_dir = os.path.dirname(os.path.abspath(__file__))
model_path = os.path.join(current_dir, 'cv_model', 'weights', 'solar_run_1', 'weights', 'best.pt')
print("Loading YOLOv8 Model...")
model = YOLO(model_path)

@app.get("/")
def read_root():
    return {"message": "Solar System AI Backend is Running!"}

@app.post("/predict")
async def predict_planet(file: UploadFile = File(...)):
    # 2. Save the uploaded image temporarily
    temp_file_path = f"temp_{file.filename}"
    with open(temp_file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    
    # 3. Ask the AI to predict
    results = model.predict(source=temp_file_path, verbose=False)
    
    # 4. Extract the results
    names_dict = results[0].names
    probs = results[0].probs.data.tolist()
    highest_prob_index = probs.index(max(probs))
    predicted_planet = names_dict[highest_prob_index]
    confidence = max(probs) * 100
    
    # 5. Clean up the temp file
    os.remove(temp_file_path)
    
    # 6. Send the answer back to the frontend
    return {
        "planet": predicted_planet.upper(),
        "confidence": round(confidence, 2)
    }