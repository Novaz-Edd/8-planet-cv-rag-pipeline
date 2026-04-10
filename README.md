# Solar System CV-RAG Engine

[![Python](https://img.shields.io/badge/Python-3.8+-blue.svg)](https://www.python.org/)
[![React](https://img.shields.io/badge/React-18+-61DAFB.svg)](https://react.dev/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009485.svg)](https://fastapi.tiangolo.com/)
[![YOLOv8](https://img.shields.io/badge/YOLOv8-Latest-FF6B35.svg)](https://github.com/ultralytics/yolov8)

An advanced AI-powered planetary image classification system combining **Computer Vision** (YOLOv8) with **Retrieval Augmented Generation** (RAG) for intelligent celestial object identification and analysis.

## 🌌 Features

- **Real-time Planetary Classification**: Identify planets and celestial objects using YOLOv8 neural networks
- **AI-Powered Chat Interface**: Ask questions about detected planets with context-aware responses via LLM integration
- **Responsive Modern UI**: Glassmorphism cyberpunk aesthetic with smooth animations and 100% zoom compatibility
- **Dual-Column Analysis Layout**: Side-by-side comparison of uploaded images and classification results
- **Professional Dashboard**: Clean, intuitive interface optimized for desktop and mobile viewing
- **Confidence Metrics**: Real-time confidence scores for planetary identifications
- **Interactive Floating Button**: Elegant FAB-based chat interface with hidden-by-default overlay

## 🛠️ Tech Stack

### Backend
- **Framework**: FastAPI (Python)
- **Computer Vision**: YOLOv8 (Ultralytics)
- **LLM Integration**: RAG Engine with document retrieval
- **Server**: Uvicorn

### Frontend
- **Framework**: React 18+
- **Build Tool**: Vite
- **Styling**: CSS3 (Grid, Flexbox, Glassmorphism)
- **HTTP Client**: Fetch API

### ML/AI
- **Model**: YOLOv8n-cls (nano classification model)
- **Training Framework**: PyTorch
- **Dataset**: Solar System planetary images (train/val splits)

## 📋 Prerequisites

- Python 3.8+
- Node.js 16+
- npm or yarn
- CUDA 11.8+ (optional, for GPU acceleration)

## 🚀 Installation

### 1. Clone Repository
```bash
git clone <repository-url>
cd CV_SolarSystem
```

### 2. Backend Setup

```bash
# Create and activate virtual environment
python -m venv .venv

# Windows
.venv\Scripts\activate

# macOS/Linux
source .venv/bin/activate

# Install dependencies
pip install -r backend/requirements.txt
```

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# or with yarn
yarn install
```

## 🏃 Running the Application

### Start Backend Server

```bash
cd backend

# Activate virtual environment
# Windows: .venv\Scripts\activate
# macOS/Linux: source ../.venv/bin/activate

# Start FastAPI server
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

Backend will be available at: `http://127.0.0.1:8000`

### Start Frontend Development Server

```bash
cd frontend

# Start Vite dev server
npm run dev
```

Frontend will be available at: `http://localhost:5174`

## 📁 Project Structure

```
CV_SolarSystem/
├── backend/
│   ├── main.py                 # FastAPI application entry point
│   ├── yolov8n-cls.pt          # YOLOv8 pre-trained model
│   ├── cv_model/
│   │   ├── predict.py          # Inference pipeline
│   │   ├── train.py            # Model training script
│   │   ├── dataset/
│   │   │   ├── train/          # Training images (8 planets)
│   │   │   └── val/            # Validation images (8 planets)
│   │   └── weights/
│   │       └── solar_run_1/    # Fine-tuned model weights
│   └── rag_engine/
│       └── data/               # RAG knowledge base
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx             # Main React component
│   │   ├── App.css             # Global styles
│   │   ├── main.jsx            # Entry point
│   │   └── assets/             # Static assets
│   ├── index.html              # HTML template
│   ├── package.json            # Dependencies
│   └── vite.config.js          # Vite configuration
│
└── README.md                   # This file
```

## 🔌 API Endpoints

### Prediction Endpoint
```
POST /predict
Content-Type: multipart/form-data

Body:
  file: <image-file>

Response:
{
  "planet": "Mars",
  "confidence": 0.94,
  "class_id": 5,
  "timestamp": "2024-04-10T12:30:45"
}
```

### Chat Endpoint
```
POST /chat
Content-Type: application/json

Body:
{
  "message": "Tell me about Mars",
  "planet_context": "Mars"
}

Response:
{
  "response": "Mars is the fourth planet...",
  "timestamp": "2024-04-10T12:30:45"
}
```

## 🎨 UI Components

### Main Dashboard
- **Header**: "SOLAR SYSTEM CV-RAG ENGINE" with animated gradient text
- **Upload Area**: Drag-and-drop zone for celestial images
- **Analysis View**: 2-column layout with image and classification results
- **Chat Overlay**: Floating Action Button (FAB) with hidden chat interface
- **Confidence Display**: Real-time classification confidence with visual indicators

### Responsive Design
- **Desktop (>1024px)**: 2-column analysis layout
- **Tablet (768-1024px)**: Single column with optimized spacing
- **Mobile (<768px)**: Full-screen single column with compact components
- **100% Zoom Compatible**: Optimized sizing for accessibility

## 🎓 Supported Planets

1. Mercury
2. Venus
3. Earth
4. Mars
5. Jupiter
6. Saturn
7. Uranus
8. Neptune

## ⚙️ Configuration

### Backend Configuration
Edit `backend/main.py` to modify:
- Model path and weights
- Confidence thresholds
- API host and port

### Frontend Configuration
Edit `frontend/vite.config.js` to modify:
- Development server port
- Build output directory
- API base URL (defaults to `http://127.0.0.1:8000`)

### Model Configuration
Training hyperparameters in `backend/cv_model/train.py`:
- Epochs
- Batch size
- Learning rate
- Data augmentation settings

## 📊 Model Details

- **Architecture**: YOLOv8n (Nano variant for speed)
- **Input Size**: 640x640 pixels
- **Classes**: 8 (planets)
- **Training**: `solar_run_1` checkpoint
- **Inference Speed**: ~10ms per image (CPU)

## 🔐 Security Considerations

- API runs on localhost by default
- Validate file uploads are valid images
- Implement CORS policies before production deployment
- Use environment variables for sensitive configurations

## 📦 Dependencies

### Backend
- fastapi
- uvicorn
- opencv-python
- pillow
- torch
- torchvision
- ultralytics (YOLOv8)

### Frontend
- react
- react-dom
- vite

See `requirements.txt` for complete versions.

## 🐛 Troubleshooting

### Backend Issues

**CUDA Not Found**
```bash
# Install CPU-only PyTorch
pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cpu
```

**Port Already in Use**
```bash
# Change port in main.py
uvicorn main:app --port 8001
```

### Frontend Issues

**Dependencies Not Installed**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Development Server Not Starting**
```bash
npm run dev -- --host 0.0.0.0
```

## 🚀 Deployment

### Docker (Recommended)
```bash
# Build image
docker build -t cv-rag-engine .

# Run container
docker run -p 8000:8000 -p 5174:5174 cv-rag-engine
```

### Manual Deployment
1. Install dependencies on target machine
2. Use process manager (PM2, Gunicorn, systemd)
3. Configure reverse proxy (Nginx, Apache)
4. Set environment variables for production

## 📈 Performance Optimization

- **GPU Acceleration**: Enable CUDA for 5-10x faster inference
- **Model Quantization**: Use INT8 quantization for edge devices
- **Image Preprocessing**: Resize to 640x640 before inference
- **Batch Processing**: Process multiple images in parallel

## 🤝 Contributing

1. Create feature branch: `git checkout -b feature/amazing-feature`
2. Commit changes: `git commit -m 'Add amazing feature'`
3. Push to branch: `git push origin feature/amazing-feature`
4. Open Pull Request

## 📝 License

This project is licensed under the MIT License - see LICENSE file for details.

## 👨‍💻 Author

Developed as an AI-powered planetary classification system combining cutting-edge computer vision and natural language processing technologies.

## 🙏 Acknowledgments

- **Ultralytics** for YOLOv8
- **Meta** for React
- **Tiangolo** for FastAPI
- Solar System dataset contributors

## 📞 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Check existing documentation
- Review error logs for debugging

## 🌟 Future Enhancements

- [ ] Real-time webcam support
- [ ] Multiple image batch processing
- [ ] Analysis history and export
- [ ] Advanced filtering and sorting
- [ ] Multi-language support
- [ ] Custom model training interface
- [ ] REST API documentation (Swagger)
- [ ] Database integration for results

---

**Last Updated**: April 2024  
**Status**: Active Development
