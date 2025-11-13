// src/components/ItemCard.tsx
import React from 'react';
import type { LostFoundItem } from '../types';
import { Link } from 'react-router-dom';
import './ItemCard.css';

interface ItemCardProps {
  item: LostFoundItem;
  onToggleResolved: (id: string) => void;
}

const ItemCard: React.FC<ItemCardProps> = ({ item, onToggleResolved }) => {
  const cardClassName = `item-card ${item.type === 'Lost' ? 'lost-item' : 'found-item'} ${item.isResolved ? 'resolved-item' : ''}`;
  const category = (item.itemCategory === 'Lainnya' && item.itemCategoryOther) 
    ? item.itemCategoryOther 
    : item.itemCategory;

  return (
    <div className={cardClassName}>
      <div className="item-card-header">
        <img 
          src={item.photo || 'https://placehold.co/150x150/2f333a/e0e0e0?text=Foto'} 
          alt={item.itemName} 
          className="item-card-photo"
          onError={(e) => (e.currentTarget.src = 'https://placehold.co/150x150/2f333a/e0e0e0?text=Error')}
        />
        <div className="item-card-info">
          {category && <span className="item-card-category-tag">{category}</span>}
          <h3 className="item-card-title">[{item.type}] {item.itemName}</h3>
          <p className="item-card-location"><strong>Lokasi:</strong> {item.location}</p>
          <p className="item-card-date">
            <strong>{item.type === 'Lost' ? 'Tgl Hilang:' : 'Tgl Ditemukan:'}</strong> {item.eventDate}
          </p>
          <p className="item-card-status"><strong>Status:</strong> {item.isResolved ? '✅ Selesai' : '⏳ Aktif'}</p>
        </div>
      </div>
      <div className="item-card-actions">
        <Link to={`/item/${item.id}`} className="button-detail">
          Lihat Detail
        </Link>
        <button
          onClick={() => onToggleResolved(item.id)}
          className="button-toggle-resolved"
        >
          {item.isResolved ? 'Tandai Belum Selesai' : 'Tandai Selesai'}
        </button>
      </div>
    </div>
  );
};
export default ItemCard;