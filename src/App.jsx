import React from "react";
import { Routes, Route, Link, Navigate } from "react-router-dom";
import PhotoList from "./pages/PhotoList";
import PhotoDetail from "./pages/PhotoDetail";
import "./App.css";


export default function App() {
  return (
    <div>
      <header className="header">
        <div className="container">
          <Link to="/" className="brand">Picsum</Link>
        </div>
      </header>

      <main className="container" style={{ paddingTop: 20 }}>
        <Routes>
          <Route path="/" element={<Navigate to="/photos" replace />} />
          <Route path="/photos" element={<PhotoList />} />
          <Route path="/photos/:id" element={<PhotoDetail />} />
          <Route path="*" element={<div>Page not found</div>} />
        </Routes>
      </main>
    </div>
  );
}
