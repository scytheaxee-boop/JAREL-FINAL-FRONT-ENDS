// src/pages/DiscoveredItemsPage.tsx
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

const DiscoveredItemsPage: React.FC<PageProps> = ({ items, onToggleResolved, filters, onFilterChange, allCategories }) => {
  // Filter HANYA untuk item 'Lost' yang SUDAH 'Resolved'
  const discoveredItems = items.filter(item => item.type === 'Lost' && item.isResolved);

  return (
    <div>
      <h2>Arsip: Barang Hilang (Sudah Ditemukan)</h2>
      
      <FilterBar 
        filters={filters} 
        onFilterChange={onFilterChange}
        allCategories={allCategories}
      />

      {discoveredItems.length > 0 ? (
        discoveredItems.map(item => (
          <ItemCard key={item.id} item={item} onToggleResolved={onToggleResolved} />
        ))
      ) : (
        <p>Tidak ada arsip barang hilang yang ditemukan.</p>
      )}
    </div>
  );
};
export default DiscoveredItemsPage;