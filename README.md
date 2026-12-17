# Text-to-Image Application

A modern full-stack application that generates images from text prompts using Hugging Face's Inference API.

## Project Structure

```
text-to-image-app/
│
├── backend/                # FastAPI backend
│   ├── app/
│   │   ├── config/        # Configuration settings
│   │   ├── routes/        # API endpoints
│   │   ├── services/      # Business logic (HF integration)
│   │   └── main.py        # Entry point
│   ├── .env               # Environment variables (Add HF_TOKEN here)
│   └── requirements.txt    # Python dependencies
│
├── frontend/               # React (Vite) frontend
└── README.md
```

## Setup Instructions

### Backend

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create a virtual environment and install dependencies:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   ```
3. Create a `.env` file from `.env.example` and add your `HF_TOKEN`.
4. Run the backend:
   ```bash
   python app/main.py
   ```

### Frontend

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
