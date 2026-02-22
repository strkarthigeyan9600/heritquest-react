import React from 'react';

export default function Footer(){
  return (
    <footer className="mt-12 bg-gray-900 text-white p-8 rounded-t-lg">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-start gap-6">
        <div>
          <div className="text-2xl font-serif">HeritQuest</div>
          <div className="muted text-sm mt-2">Preserving culture through technology.</div>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h5 className="text-sm font-semibold">Explore</h5>
            <ul className="mt-2 text-sm muted">
              <li>Heritage Sites</li>
              <li>Festivals</li>
            </ul>
          </div>
          <div>
            <h5 className="text-sm font-semibold">Company</h5>
            <ul className="mt-2 text-sm muted">
              <li>About</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="container mx-auto text-center muted text-xs mt-6">© 2026 HeritQuest. All rights reserved.</div>
    </footer>
  );
}
