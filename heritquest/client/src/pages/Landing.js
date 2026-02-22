import React from 'react';
import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="hero container mx-auto">
      <div className="grid grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-5xl font-serif">Explore the Cultural World Map</h1>
          <p className="mt-6 muted">Interactive AI-powered storytelling about heritage sites, festivals and traditions. Click any location to reveal its story.</p>
          <div className="mt-8">
            <Link to="/map" className="btn-primary mr-4">Open Map</Link>
            <Link to="/chat" className="px-6 py-3 border rounded">Ask Guide</Link>
          </div>
        </div>
        <div>
          <div className="card p-6">
            <h3 className="font-semibold">Featured Story</h3>
            <p className="mt-2">The Sacred Temples of South India — Discover architectural brilliance and cultural significance.</p>
            <div className="mt-4">
              <img src="https://images.unsplash.com/photo-1549887534-9b8a283b9f5a?auto=format&fit=crop&w=1200&q=60" alt="temple" className="rounded w-full h-48 object-cover" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
