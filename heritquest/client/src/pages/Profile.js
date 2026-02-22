import React, { useEffect, useState } from 'react';
import API from '../services/api';

export default function Profile(){
  const [profile, setProfile] = useState(null);

  useEffect(()=>{
    API.get('/auth/profile').then(r=>setProfile(r.data)).catch(()=>{});
  },[]);

  if (!profile) return <div className="p-6 card">Please sign in to view your profile.</div>;

  return (
    <div className="card p-6">
      <h3 className="text-2xl">{profile.name}</h3>
      <div className="muted mt-2">{profile.email}</div>
      <div className="mt-4">
        <h5 className="font-semibold">Preferences</h5>
        <div className="muted">Language: {profile.preferences?.language || 'en'}</div>
        <div className="muted">Region: {profile.preferences?.region || 'India'}</div>
      </div>
    </div>
  );
}
