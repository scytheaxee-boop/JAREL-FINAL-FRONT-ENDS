// src/components/ItemForm.tsx
import React, { useState } from 'react';
import type { LostFoundItem, ItemType } from '../types';
import { useNavigate } from 'react-router-dom';
import { ITEM_CATEGORIES } from '../constants';
import './ItemForm.css';

type FormData = Omit<LostFoundItem, 'id' | 'isResolved' | 'datePosted' | 'type'>;

const initialFormState: FormData = {
  itemName: '',
  description: '',
  location: '',
  eventDate: new Date().toISOString().split('T')[0],
  itemCategory: ITEM_CATEGORIES[0],
  itemCategoryOther: '',
  photo: '',
  ownerName: '',
  email: '',
  phone: '',
};

interface ItemFormProps {
  onAddItem: (item: Omit<LostFoundItem, 'id' | 'isResolved' | 'datePosted'>) => void;
  type: ItemType;
}

const ItemForm: React.FC<ItemFormProps> = ({ onAddItem, type }) => {
  const [formData, setFormData] = useState<FormData>(initialFormState);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setFormData(prev => ({ ...prev, photo: base64String }));
        setPhotoPreview(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddItem({
      ...formData,
      type: type,
    });
    setFormData(initialFormState);
    setPhotoPreview(null);
    navigate(type === 'Lost' ? '/lost' : '/found');
  };

  const isCategoryOther = formData.itemCategory === 'Lainnya';
  
  const formTitle = type === 'Lost' ? 'Info Barang Hilang' : 'Info Barang Temuan';
  const dateLabel = type === 'Lost' ? 'Tanggal Hilang' : 'Tanggal Ditemukan';
  const locationLabel = type === 'Lost' ? 'Lokasi Terakhir Hilang' : 'Lokasi Penemuan';

  return (
    <form onSubmit={handleSubmit} className="item-form">
      <div className="form-section">
        <h4>Info Kontak Anda</h4>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="ownerName">Nama Anda</label>
            <input type="text" id="ownerName" name="ownerName" value={formData.ownerName} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Nomor HP</label>
            <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required />
          </div>
        </div>
      </div>
      <div className="form-section">
        <h4>{formTitle}</h4>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="itemName">Nama Barang</label>
            <input type="text" id="itemName" name="itemName" value={formData.itemName} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="eventDate">{dateLabel}</label>
            <input type="date" id="eventDate" name="eventDate" value={formData.eventDate} onChange={handleChange} required />
          </div>
        </div>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="itemCategory">Tipe Barang</label>
            <select id="itemCategory" name="itemCategory" value={formData.itemCategory} onChange={handleChange} required>
              {ITEM_CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>
          {isCategoryOther && (
            <div className="form-group">
              <label htmlFor="itemCategoryOther">Tipe Barang (Lainnya)</label>
              <input type="text" id="itemCategoryOther" name="itemCategoryOther" value={formData.itemCategoryOther} onChange={handleChange} required />
            </div>
          )}
        </div>
        <div className="form-group">
          <label htmlFor="location">{locationLabel}</label>
          <input type="text" id="location" name="location" value={formData.location} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="description">Deskripsi Detail</label>
          <textarea id="description" name="description" value={formData.description} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="photo">Upload Foto (Wajib)</label>
          <input type="file" id="photo" name="photo" accept="image/*" onChange={handlePhotoChange} required />
        </div>
        {photoPreview && (
          <div className="photo-preview-container">
            <img src={photoPreview} alt="Preview" className="photo-preview" />
          </div>
        )}
      </div>
      <button type="submit" className="submit-button">Posting Laporan</button>
    </form>
  );
};
export default ItemForm;