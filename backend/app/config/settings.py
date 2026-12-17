import os
from dotenv import load_dotenv

load_dotenv()

HF_TOKEN = os.getenv("HF_TOKEN") or os.getenv("HF_API_KEY")
MODEL_ID = os.getenv("MODEL_ID") or "stabilityai/stable-diffusion-xl-base-1.0"