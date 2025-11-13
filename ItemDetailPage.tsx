// src/pages/ItemDetailPage.tsx
// GANTI SEMUA ISINYA DENGAN INI

import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom'; // Import useNavigate
import type { LostFoundItem } from '../types';
import './ItemDetailPage.css';

interface ItemDetailPageProps {
  items: LostFoundItem[];
  onDeleteItem: (id: string) => void; // Tambahkan prop onDeleteItem
}

const ItemDetailPage: React.FC<ItemDetailPageProps> = ({ items, onDeleteItem }) => {
  const { itemId } = useParams<{ itemId: string }>(); 
  const navigate = useNavigate(); // Hook untuk redirect
  const item = items.find(i => i.id === itemId);

  // Fungsi untuk handle hapus
  const handleDelete = () => {
    // Minta konfirmasi
    if (window.confirm("Apakah Anda yakin ingin menghapus laporan ini secara permanen?")) {
      if(item) {
        onDeleteItem(item.id);
        navigate("/"); // Kembali ke home setelah hapus
      }
    }
  };

  if (!item) {
    return (
      <div className="item-detail-not-found">
        <h2>Item tidak ditemukan!</h2>
        <Link to="/"><button>Kembali ke Home</button></Link>
      </div>
    );
  }

  const category = (item.itemCategory === 'Lainnya' && item.itemCategoryOther) 
    ? `${item.itemCategory} (${item.itemCategoryOther})`
    : item.itemCategory;

  return (
    <div className="item-detail-container">
      <div className="detail-header">
        <img 
          src={item.photo || 'https://placehold.co/400x400/2f333a/e0e0e0?text=Foto'} 
          alt={item.itemName} 
          className="detail-photo"
          onError={(e) => (e.currentTarget.src = 'https://placehold.co/400x400/2f333a/e0e0e0?text=Error')}
        />
        <div className="detail-header-info">
          <h2 className="item-detail-title">{item.itemName}</h2>
          <p>
            <strong>Status:</strong> 
            <span className={item.isResolved ? 'detail-status-resolved' : 'detail-status-active'}>
              {item.isResolved ? '✅ Selesai' : '⏳ Aktif'}
            </span>
          </p>
          <p>
            <strong>Tipe Laporan:</strong> 
            <span className={item.type === 'Lost' ? 'detail-type-lost' : 'detail-type-found'}>
              {item.type}
            </span>
          </p>
          <p><strong>Diposting Tanggal:</strong> {item.datePosted}</p>
        </div>
      </div>
      <div className="detail-grid-container">
        <div className="detail-section">
          <h3>Detail Barang</h3>
          <div className="detail-grid-double">
            <p><strong>Tipe Barang:</strong> {category}</p>
            <p><strong>{item.type === 'Lost' ? 'Tanggal Hilang' : 'Tanggal Ditemukan'}:</strong> {item.eventDate}</p>
          </div>
          <p><strong>{item.type === 'Lost' ? 'Lokasi Hilang' : 'Lokasi Temuan'}:</strong> {item.location}</p>
          <p className="detail-description"><strong>Deskripsi:</strong> <br/> {item.description}</p>
        </div>
        <div className="detail-section">
          <h3>Info Pelapor</h3>
          <div className="detail-grid-double">
            <p><strong>Nama:</strong> {item.ownerName}</p>
            <p><strong>Email:</strong> {item.email}</p>
            <p><strong>Nomor HP:</strong> {item.phone}</p>
          </div>
        </div>
      </div>
      
      {/* Kontainer Tombol Aksi Baru */}
      <div className="detail-actions-container">
        <Link to="/" className="back-to-home-link">
          <button>Kembali ke Home</button>
        </Link>
        <button onClick={handleDelete} className="button-delete">
          Hapus Laporan
        </button>
      </div>
    </div>
  );
};
export default ItemDetailPage;