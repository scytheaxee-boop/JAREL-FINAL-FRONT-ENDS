// src/types.ts
export type ItemType = 'Lost' | 'Found';

export interface LostFoundItem {
  id: string;
  type: ItemType;
  
  // Data Barang
  itemName: string;
  description: string;
  location: string;
  eventDate: string; // Mengganti 'lostDate'
  itemCategory: string;
  itemCategoryOther?: string;
  photo: string;
  
  // Data Pelapor
  ownerName: string;
  email: string;
  phone: string;

  // Info Sistem
  datePosted: string;
  isResolved: boolean;
}