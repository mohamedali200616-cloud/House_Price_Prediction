# 🏠 House Price Prediction Full-Stack Application

A full-stack machine learning web application that predicts house prices based on various features such as location, carpet area, floor number, and more. Built with a **FastAPI** backend and a **React TypeScript** frontend.

---

## 🚀 Features

* **Real-time Price Prediction:** Powered by a pre-trained Scikit-Learn machine learning model.
* **Dynamic Location Loading:** Automatically fetches available locations from the backend API.
* **Modern & Responsive UI:** Built using React, TypeScript, and Axios with a clean dark-themed layout.
* **Robust API Validation:** Uses Pydantic for data validation and handling requests safely.

---

## 🛠️ Tech Stack

### **Backend:**
* Python & FastAPI
* Uvicorn (ASGI Server)
* Pandas & Scikit-Learn (Machine Learning Pipeline)

### **Frontend:**
* React (TypeScript)
* Axios (HTTP Client)
* HTML5 / CSS3

---

## 📁 Project Structure

```text
house-price-prediction/
│
├── backend/
│   ├── main.py          # FastAPI application & model prediction logic
│   └── model.pkl        # Pre-trained machine learning model
│
└── frontend/
    ├── src/
    │   ├── App.tsx      # Main React component
    │   └── main.tsx     # Application entry point
    ├── package.json
    └── vite.config.ts

⚙️ Setup & Installation Instructions

cd house-price-prediction

Backend Setup
Navigate to the backend directory and install dependencies:
pip install fastapi uvicorn pandas scikit-learn pydantic pydantic-settings

Run the FastAPI server using Uvicorn:
uvicorn main:app --reload

Frontend Setup
1-Navigate to the frontend directory:
cd frontend
2-Install dependencies:
npm install
3-Run the development server:
npm run dev
The frontend will typically run at http://localhost:5173.


💡 Usage
Open your browser and go to the frontend development URL.

Select your desired Location from the dropdown menu (fetched dynamically from the backend).

Input the required property features (Carpet Area, Floor Number, Bathrooms, Balconies, etc.).

Click on Predict Price to view the estimated property price in real-time.