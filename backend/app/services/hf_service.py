import requests

class HFService:
    def __init__(self):
        self.api_url = "http://127.0.0.1:7860/sdapi/v1/txt2img"

    def generate_image(self, prompt: str) -> str:

        if not prompt.strip():
            raise ValueError("Please enter an image prompt.")

        payload = {
            "prompt": prompt,
            "negative_prompt": "blurry, low quality, distorted",
            "steps": 20,
            "width": 512,
            "height": 512,
            "batch_size": 1,
            "seed": -1
        }

        response = requests.post(
            self.api_url,
            json=payload,
            timeout=300
        )

        response.raise_for_status()

        data = response.json()

        if not data.get("images"):
            raise ValueError("Draw Things returned no image.")

        image_base64 = data["images"][0]

        return f"data:image/png;base64,{image_base64}"


hf_service = HFService()