import React, { useEffect, useState } from 'react';
import { fetchPlaces } from '../services/api';
import PlaceCard from '../components/PlaceCard';

export default function Stories(){
  const [places, setPlaces] = useState([]);

  useEffect(()=>{
    fetchPlaces().then(r=>setPlaces(r.data)).catch(console.error);
  },[]);

  return (
    <div>
      <h2 className="text-3xl font-serif mb-4">Stories & Places</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {places.map(p => <PlaceCard key={p._id} place={p} />)}
      </div>
    </div>
  );
}
