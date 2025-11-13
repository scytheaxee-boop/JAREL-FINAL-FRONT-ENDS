// src/pages/ReportItemPage.tsx
// GANTI SEMUA ISINYA DENGAN INI

import React, { useState } from 'react';
import ItemForm from '../components/ItemForm';
import type { LostFoundItem, ItemType } from '../types';
import './ReportItemPage.css'; // Import CSS baru

// Props tidak lagi menerima 'type'
interface ReportItemPageProps {
  onAddItem: (item: Omit<LostFoundItem, 'id' | 'isResolved' | 'datePosted'>) => void;
}

const ReportItemPage: React.FC<ReportItemPageProps> = ({ onAddItem }) => {
  // Buat state internal untuk melacak tipe laporan
  const [type, setType] = useState<ItemType>('Lost');

  // Judul dan deskripsi dinamis
  const title = type === 'Lost' ? 'Laporkan Barang Hilang' : 'Laporkan Barang Temuan';
  const description = type === 'Lost' 
    ? 'Kehilangan sesuatu? Pilih tipe laporan dan isi formulir di bawah ini.'
    : 'Menemukan sesuatu? Pilih tipe laporan dan isi formulir di bawah ini.';

  return (
    <div>
      <h2>{title}</h2>
      <p>{description}</p>
      
      {/* Tombol Toggle Pilihan Tipe Laporan */}
      <div className="report-type-selector">
        <button
          className={`type-button ${type === 'Lost' ? 'active-lost' : ''}`}
          onClick={() => setType('Lost')}
        >
          Saya Kehilangan
        </button>
        <button
          className={`type-button ${type === 'Found' ? 'active-found' : ''}`}
          onClick={() => setType('Found')}
        >
          Saya Menemukan
        </button>
      </div>
      
      {/* Kirim 'type' dari state internal ke ItemForm */}
      <ItemForm onAddItem={onAddItem} type={type} />
    </div>
  );
};
export default ReportItemPage;