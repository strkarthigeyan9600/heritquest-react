import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import MapPage from './pages/MapPage';
import PlaceDetail from './pages/PlaceDetail';
import Chatbot from './pages/Chatbot';
import Login from './pages/Login';
import Register from './pages/Register';
import Header from './components/Header';
import Footer from './components/Footer';
import Stories from './pages/Stories';
import Profile from './pages/Profile';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto p-6">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/place/:id" element={<PlaceDetail />} />
          <Route path="/chat" element={<Chatbot />} />
          <Route path="/stories" element={<Stories />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
      <div className="container mx-auto p-6">
        <Footer />
      </div>
    </div>
  );
}
