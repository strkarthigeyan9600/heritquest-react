import React from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="bg-transparent py-6">
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center text-white font-bold">H</div>
          <div>
            <div className="text-xl font-serif">HeritQuest</div>
            <div className="text-xs muted">Explore cultural heritage</div>
          </div>
        </Link>
        <nav className="space-x-6">
          <Link to="/map" className="text-gray-700">Map</Link>
          <Link to="/chat" className="text-gray-700">Guide</Link>
          <Link to="/stories" className="text-gray-700">Stories</Link>
          <Link to="/login" className="px-3 py-2 border rounded">Sign In</Link>
        </nav>
      </div>
    </header>
  );
}
