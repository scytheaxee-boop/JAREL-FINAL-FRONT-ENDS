// src/pages/ReceivedItemsPage.tsx
// BUAT FILE BARU INI

import React from 'react';
import type { LostFoundItem } from '../types';
import ItemCard from '../components/ItemCard';
import FilterBar from '../components/FilterBar';

// Tipe untuk props halaman
interface PageProps {
  items: LostFoundItem[];
  onToggleResolved: (id: string) => void;
  filters: {
    searchTerm: string;
    sortOrder: string;
    categoryFilter: string;
  };
  onFilterChange: (name: string, value: string) => void;
  allCategories: string[];
}

const ReceivedItemsPage: React.FC<PageProps> = ({ items, onToggleResolved, filters, onFilterChange, allCategories }) => {
  // Filter HANYA untuk item 'Found' yang SUDAH 'Resolved'
  const receivedItems = items.filter(item => item.type === 'Found' && item.isResolved);

  return (
    <div>
      <h2>Arsip: Barang Temuan (Sudah Diterima)</h2>
      
      <FilterBar 
        filters={filters} 
        onFilterChange={onFilterChange}
        allCategories={allCategories}
      />

      {receivedItems.length > 0 ? (
        receivedItems.map(item => (
          <ItemCard key={item.id} item={item} onToggleResolved={onToggleResolved} />
        ))
      ) : (
        <p>Tidak ada arsip barang temuan yang sudah diterima.</p>
      )}
    </div>
  );
};
export default ReceivedItemsPage;