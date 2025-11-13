// src/pages/LostItemsPage.tsx
// GANTI SEMUA ISINYA DENGAN INI

import React from 'react';
import type { LostFoundItem } from '../types';
import ItemCard from '../components/ItemCard';
import FilterBar from '../components/FilterBar';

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

const LostItemsPage: React.FC<PageProps> = ({ items, onToggleResolved, filters, onFilterChange, allCategories }) => {
  // Filter HANYA item 'Lost' dan BELUM 'Resolved'
  const lostItems = items.filter(item => item.type === 'Lost' && !item.isResolved);

  return (
    <div>
      <h2>Daftar Barang Hilang (Aktif)</h2>
      <FilterBar 
        filters={filters} 
        onFilterChange={onFilterChange}
        allCategories={allCategories}
      />
      {lostItems.length > 0 ? (
        lostItems.map(item => (
          <ItemCard key={item.id} item={item} onToggleResolved={onToggleResolved} />
        ))
      ) : (
        <p>Tidak ada barang hilang aktif yang cocok dengan filter Anda.</p>
      )}
    </div>
  );
};
export default LostItemsPage;