import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [formData, setFormData] = useState({
    location: '',
    carpet_area_sqft: '1000',
    floor_num: '2',
    bathroom: '2',
    balcony: '1',
    Furnishing: 'Semi-Furnished',
    Transaction: 'Resale',
    Ownership: 'Freehold',
    facing: 'North',
  });

  const [locations, setLocations] = useState<string[]>([]);
  const [predictedPrice, setPredictedPrice] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // جلب الأماكن تلقائياً عند تحميل الصفحة
  useEffect(() => {
    axios.get('http://localhost:8000/locations')
      .then(res => {
        if (res.data && res.data.locations) {
          setLocations(res.data.locations);
          if (res.data.locations.length > 0) {
            setFormData(prev => ({ ...prev, location: res.data.locations[0] }));
          }
        }
      })
      .catch(err => console.error("Error fetching locations:", err));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setPredictedPrice(null);

    try {
      const response = await axios.post('http://localhost:8000/predict', {
        carpet_area_sqft: Number(formData.carpet_area_sqft),
        floor_num: Number(formData.floor_num),
        bathroom: Number(formData.bathroom),
        balcony: Number(formData.balcony),
        location_grouped: formData.location,
        Furnishing: formData.Furnishing,
        Transaction: formData.Transaction,
        Ownership: formData.Ownership,
        facing: formData.facing,
      });

      const data = response.data;
      const price = typeof data === 'number' 
        ? data 
        : (data.predicted_price_rupees ?? data.prediction ?? data.price ?? data.predicted_price);
        
      setPredictedPrice(price);
    } catch (err: any) {
      console.error('Prediction error:', err);
      setError('Failed to calculate price. Please check input data.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', fontFamily: 'sans-serif', padding: '20px', background: '#121212', color: '#fff', borderRadius: '8px' }}>
      <h2 style={{ textAlign: 'center' }}>🏠 House Price Prediction</h2>

      {error && <div style={{ color: '#ff6b6b', marginBottom: '10px', textAlign: 'center' }}>{error}</div>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <label>
          Location:
          <select
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '10px', marginTop: '5px', borderRadius: '4px', background: '#222', color: '#fff', border: '1px solid #444' }}
          >
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </label>

        <label>
          Carpet Area (sqft):
          <input
            type="number"
            name="carpet_area_sqft"
            value={formData.carpet_area_sqft}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '10px', marginTop: '5px', borderRadius: '4px', background: '#222', color: '#fff', border: '1px solid #444' }}
          />
        </label>

        <div style={{ display: 'flex', gap: '10px' }}>
          <label style={{ flex: 1 }}>
            Floor Num:
            <input
              type="number"
              name="floor_num"
              value={formData.floor_num}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: '10px', marginTop: '5px', borderRadius: '4px', background: '#222', color: '#fff', border: '1px solid #444' }}
            />
          </label>
          <label style={{ flex: 1 }}>
            Bathrooms:
            <input
              type="number"
              name="bathroom"
              value={formData.bathroom}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: '10px', marginTop: '5px', borderRadius: '4px', background: '#222', color: '#fff', border: '1px solid #444' }}
            />
          </label>
        </div>

        <label>
          Balconies:
          <input
            type="number"
            name="balcony"
            value={formData.balcony}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '10px', marginTop: '5px', borderRadius: '4px', background: '#222', color: '#fff', border: '1px solid #444' }}
          />
        </label>

        <button 
          type="submit" 
          disabled={loading}
          style={{ padding: '12px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', marginTop: '10px' }}
        >
          {loading ? 'Calculating...' : 'Predict Price'}
        </button>
      </form>

      {predictedPrice !== null && (
        <div style={{ marginTop: '20px', padding: '15px', background: '#1e1e1e', borderRadius: '5px', textAlign: 'center', border: '1px solid #333' }}>
          <h3>Predicted Price: <span style={{ color: '#4dabf7' }}>{predictedPrice}</span> Rupees</h3>
        </div>
      )}
    </div>
  );
}

export default App;