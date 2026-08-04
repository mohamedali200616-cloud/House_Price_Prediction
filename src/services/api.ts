import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 5000, // إلغاء الطلب تلقائياً بعد 5 ثوانٍ في حال عدم استجابة الباك إند
});

export interface HousePredictionPayload {
  location: string;
  carpet_area_sqft: number;
  floor_num: number;
  bathroom: number;
  balcony: number;
  furnishing: string;
  transaction: string;
  ownership: string;
  facing: string;
}

export const getLocations = async (): Promise<string[]> => {
  try {
    const response = await api.get('/locations');
    console.log("Locations API Response:", response.data);

    const data = response.data;

    if (Array.isArray(data) && data.length > 0) return data;
    if (data.locations && Array.isArray(data.locations) && data.locations.length > 0) return data.locations;
    if (data.data && Array.isArray(data.data) && data.data.length > 0) return data.data;

    if (typeof data === 'object' && data !== null) {
      const extracted = Object.values(data).flat() as string[];
      if (extracted.length > 0) return extracted;
    }

    return ["agra", "delhi", "mumbai", "bangalore"];
  } catch (error) {
    console.error("Error fetching locations:", error);
    return ["agra", "delhi", "mumbai", "bangalore"];
  }
};

export const predictHousePrice = async (payload: HousePredictionPayload): Promise<any> => {
  const response = await api.post('/predict', payload);
  return response.data;
};