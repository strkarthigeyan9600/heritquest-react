import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function PlaceCard({ place }){
  const nav = useNavigate();
  return (
    <div className="card p-4 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => nav(`/place/${place._id}`)}>
      <div className="flex items-center gap-4">
        <div className="w-20 h-20 bg-gray-100 rounded overflow-hidden">
          {place.images && place.images[0] ? <img src={place.images[0]} alt="" className="w-full h-full object-cover"/> : <div className="w-full h-full flex items-center justify-center muted">No image</div>}
        </div>
        <div>
          <div className="font-semibold">{place.title}</div>
          <div className="text-sm muted">{place.region} • {place.category}</div>
        </div>
      </div>
    </div>
  );
}
