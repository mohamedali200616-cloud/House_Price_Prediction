from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import joblib
import json
import pandas as pd
from pydantic import BaseModel


model = joblib.load("models/house_price.pkl")

with open("models/locations.json", "r") as f:
    valid_locations = json.load(f)

app = FastAPI(title="House Price Prediction API", version="1.0")


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class HouseFeatures(BaseModel):
    carpet_area_sqft: float
    floor_num: int
    bathroom: int
    balcony: int
    location_grouped: str
    Furnishing: str
    Transaction: str
    Ownership: str
    facing: str

    class Config:
        populate_by_name = True

@app.get("/")
def home():
    return {"message": "Welcome to House Price Prediction API! Use /predict for estimations."}


@app.get("/locations")
def get_locations():
    return {"locations": valid_locations}


@app.post("/predict")
def predict_price(features: HouseFeatures):
    try:
        # استخدام القاموس (Dictionary) المباشر لضمان مطابقة أسماء الأعمدة مع الموديل
        input_data = pd.DataFrame([{
            "carpet_area_sqft": float(features.carpet_area_sqft),
            "floor_num": int(features.floor_num),
            "bathroom": int(features.bathroom),
            "balcony": int(features.balcony),
            "location_grouped": features.location_grouped,
            "Furnishing": features.Furnishing,
            "Transaction": features.Transaction,
            "Ownership": features.Ownership,
            "facing": features.facing
        }])
        
        predicted_price = model.predict(input_data)[0]
        return {"predicted_price_rupees": round(float(predicted_price), 2)}
        
    except Exception as e:
        print(f"Server Error Details: {e}")
        return {"error": str(e)}