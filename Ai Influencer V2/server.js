const express = require('express');
const cors = require('cors');
const path = require('path');
const multer = require('multer');
const { VertexAI } = require('@google-cloud/vertexai');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

// Set up static files for frontend and uploads
app.use(express.static(path.join(__dirname, 'frontend/dist')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Set up multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // In a real cloud run environment without persistent disk, you'd save to Google Cloud Storage.
    // For simplicity, we write to a local temp folder or just use memory storage to send to Vertex directly.
    cb(null, '/tmp'); 
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage: storage });

// Initialize Vertex AI
// NOTE: This relies on Application Default Credentials (ADC) in Cloud Run.
const project = process.env.GOOGLE_CLOUD_PROJECT || 'YOUR_PROJECT_ID';
const location = process.env.GOOGLE_CLOUD_LOCATION || 'us-central1';
let vertexAI;
try {
  vertexAI = new VertexAI({ project: project, location: location });
} catch (e) {
  console.log("Vertex AI initialization failed. Please configure GCP project details.");
}

// Generative Models
// Imagen 4 (placeholder model name, check actual Imagen 4 name for your project)
const imagenModel = 'imagegeneration@006'; 
// Veo (placeholder for video generation)
const veoModel = 'veo@001'; 

app.post('/api/generate-photo', upload.single('image'), async (req, res) => {
  try {
    const prompt = req.body.prompt;
    const file = req.file; // product image or reference image

    if (!vertexAI) {
      return res.status(500).json({ error: 'Vertex AI is not configured.' });
    }

    // In a real implementation, you would construct the request to Imagen 4 here.
    // As of now, the Node.js Vertex AI SDK has limited support for Imagen. You often use the REST API.
    // For demonstration, we simulate the delay and return a mock URL.
    
    /* Example REST call logic:
       POST https://${location}-aiplatform.googleapis.com/v1/projects/${project}/locations/${location}/publishers/google/models/${imagenModel}:predict
    */

    console.log(`Generating photo for prompt: ${prompt}`);
    
    // Simulating API call
    setTimeout(() => {
      res.json({
        success: true,
        type: 'photo',
        // In reality, return the generated image URL or base64
        url: 'https://via.placeholder.com/800x800.png?text=Generated+Imagen+Photo'
      });
    }, 2000);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to generate photo.' });
  }
});

app.post('/api/generate-video', upload.single('image'), async (req, res) => {
  try {
    const prompt = req.body.prompt;
    const file = req.file;

    if (!vertexAI) {
      return res.status(500).json({ error: 'Vertex AI is not configured.' });
    }

    console.log(`Generating video for prompt: ${prompt}`);

    // Simulating API call for Veo
    setTimeout(() => {
      res.json({
        success: true,
        type: 'video',
        // Return a mock video URL
        url: 'https://www.w3schools.com/html/mov_bbb.mp4' 
      });
    }, 4000);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to generate video.' });
  }
});

// Serve frontend for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend/dist/index.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
