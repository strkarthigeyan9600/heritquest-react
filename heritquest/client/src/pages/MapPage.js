import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { fetchPlaces } from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function MapPage() {
  const [places, setPlaces] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPlaces().then(r => setPlaces(r.data)).catch(console.error);
  }, []);

  return (
    <div>
      <h2 className="text-2xl mb-4">Interactive Map</h2>
      <MapContainer center={[20.5937,78.9629]} zoom={5} className="leaflet-container">
        <TileLayer url={`https://api.mapbox.com/styles/v1/{id}/tiles/{z}/{x}/{y}?access_token=${process.env.REACT_APP_MAPBOX_TOKEN || ''}`} attribution="&copy; OpenStreetMap contributors"/>
        {places.map(p => (
          <Marker key={p._id} position={[p.lat, p.lng]}>
            <Popup>
              <div>
                <strong>{p.title}</strong>
                <div className="mt-2">
                  <button className="text-amber-600" onClick={() => navigate(`/place/${p._id}`)}>View</button>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
