from pydantic import BaseModel, Field

class PredictionRequest(BaseModel):
    carpet_area_sqft: float = Field(..., gt=0, description="المساحة بالقدم المربع")
    floor_num: int = Field(0, ge=0, description="رقم الطابق")
    bathroom: int = Field(1, ge=0, description="عدد الحمامات")
    balcony: int = Field(0, ge=0, description="عدد البلكونات")
    location_grouped: str = Field("other", description="الموقع")
    Furnishing: str = Field("Unfurnished", description="حالة التأثيث")
    Transaction: str = Field("Resale", description="نوع الصفقة")
    Ownership: str = Field("Freehold", description="نوع الملكية")
    facing: str = Field("North", description="الواجهة")

class PredictionResponse(BaseModel):
    predicted_price: float
