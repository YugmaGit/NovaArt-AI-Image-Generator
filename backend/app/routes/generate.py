from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.hf_service import hf_service

router = APIRouter()


class PromptRequest(BaseModel):
    prompt: str


@router.post("/generate")
def generate_image(data: PromptRequest):
    try:
        image_base64 = hf_service.generate_image(data.prompt)

        if not image_base64:
            raise HTTPException(
                status_code=502,
                detail="No image was returned by Hugging Face."
            )

        return {"image": image_base64}

    except HTTPException:
        raise

    except Exception as e:
        print(f"Image generation failed: {e}")

        raise HTTPException(
            status_code=502,
            detail="Image generation failed. Check backend logs."
        )