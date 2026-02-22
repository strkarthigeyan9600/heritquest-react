import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchPlace, chat } from '../services/api';

export default function PlaceDetail() {
  const { id } = useParams();
  const [place, setPlace] = useState(null);
  const [story, setStory] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPlace(id).then(r => setPlace(r.data)).catch(console.error);
  }, [id]);

  const playStory = async () => {
    setLoading(true);
    try {
      const res = await chat({ query: `Tell me a narrative-style story about ${place.title} including timeline and significance`, userId: null, voice: 'Aditi' });
      setStory(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  if (!place) return <div>Loading...</div>;
  return (
    <div className="grid grid-cols-3 gap-6">
      <div className="col-span-2">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-serif">{place.title}</h2>
            <div className="text-sm muted">{place.region} • {place.category}</div>
          </div>
          <p className="mt-3 muted">{place.description}</p>
          <div className="mt-6">
            <button className="btn-primary" onClick={playStory} disabled={loading}>{loading ? 'Generating...' : 'Play AI Story'}</button>
          </div>
          {story && (
            <div className="mt-6 p-4 bg-gray-50 rounded">
              <h3 className="font-semibold">AI Story</h3>
              <p className="mt-2">{story.text}</p>
              {story.audioUrl && (
                <div className="mt-4">
                  <audio src={story.audioUrl} controls />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      <aside>
        <div className="card p-4">
          <h4 className="font-semibold">Images</h4>
          <div className="mt-3 space-y-3">
            {place.images?.length ? place.images.map((u, i) => <img key={i} src={u} alt="" className="w-full rounded" />) : <div className="text-gray-500">No images</div>}
          </div>
          <div className="mt-4">
            <h5 className="font-semibold">Details</h5>
            <div className="muted text-sm mt-2">Lat: {place.lat} • Lng: {place.lng}</div>
          </div>
        </div>
      </aside>
    </div>
  );
}
