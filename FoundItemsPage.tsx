// src/pages/FoundItemsPage.tsx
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

const FoundItemsPage: React.FC<PageProps> = ({ items, onToggleResolved, filters, onFilterChange, allCategories }) => {
  // Filter HANYA item 'Found' dan BELUM 'Resolved'
  const foundItems = items.filter(item => item.type === 'Found' && !item.isResolved);

  return (
    <div>
      <h2>Daftar Barang Temuan (Aktif)</h2>
      <FilterBar 
        filters={filters} 
        onFilterChange={onFilterChange}
        allCategories={allCategories}
      />
      {foundItems.length > 0 ? (
        foundItems.map(item => (
          <ItemCard key={item.id} item={item} onToggleResolved={onToggleResolved} />
        ))
      ) : (
        <p>Tidak ada barang temuan aktif yang cocok dengan filter Anda.</p>
      )}
    </div>
  );
};
export default FoundItemsPage;