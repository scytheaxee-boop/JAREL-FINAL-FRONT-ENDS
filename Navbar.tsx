// src/components/Navbar.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-link">Home</Link>
      
      {/* Link Aktif */}
      <Link to="/lost" className="navbar-link">Barang Hilang</Link>
      <Link to="/found" className="navbar-link">Barang Temuan</Link>
      
      {/* Link Arsip */}
      <Link to="/discovered" className="navbar-link navbar-link-archive">Ditemukan</Link>
      <Link to="/received" className="navbar-link navbar-link-archive">Diterima</Link>
      
      {/* --- Tombol Laporan Tunggal --- */}
      <Link to="/report" className="navbar-link navbar-report-button">
        Buat Laporan
      </Link>
    </nav>
  );
};
export default Navbar;