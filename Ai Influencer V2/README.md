# AI Influencer Studio (Aguila May)

This is a full-stack AI Influencer Studio designed for Cloud Run. It features a zero-gravity premium UI, a Node.js Express backend, and a Vite React frontend.

## Features
- **Frontend**: React, Tailwind CSS, Framer Motion. Zero-gravity premium aesthetic.
- **Backend**: Node.js, Express, integration with `@google-cloud/vertexai`.
- **Infrastructure**: Single container deployed to Cloud Run.

## Deployment to Cloud Run

Since you don't need to run this locally, you can deploy it directly to Google Cloud Run using the `gcloud` CLI.

1. Ensure you have the [Google Cloud CLI](https://cloud.google.com/sdk/docs/install) installed, or use the Google Cloud Shell in your browser.
2. Authenticate and select your project:
   ```bash
   gcloud auth login
   gcloud config set project YOUR_PROJECT_ID
   ```
3. Enable required APIs:
   ```bash
   gcloud services enable run.googleapis.com cloudbuild.googleapis.com aiplatform.googleapis.com
   ```
4. Deploy the application:
   ```bash
   gcloud run deploy ai-influencer-studio \
     --source . \
     --region us-central1 \
     --allow-unauthenticated
   ```

Cloud Build will automatically detect the `Dockerfile`, build the React frontend, set up the Node.js backend, and deploy it securely to Cloud Run.

## Vertex AI Integration (Imagen 4 and Veo)

The API endpoints in `server.js` (`/api/generate-photo` and `/api/generate-video`) are set up to use `@google-cloud/vertexai`.
- **Photo**: Uses Imagen 4 model (placeholder `imagegeneration@006`).
- **Video**: Uses Veo model (`veo@001`). 

Currently, they are set to use mocked delays and URLs for demonstration since Veo is in private preview and requires allowlisting. Once your Google Cloud Project has access to these models, you can update the logic inside `server.js` to execute the real Vertex AI calls!
