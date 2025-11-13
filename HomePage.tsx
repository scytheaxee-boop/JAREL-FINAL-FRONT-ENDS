// src/pages/HomePage.tsx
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

const HomePage: React.FC<PageProps> = ({ items, onToggleResolved, filters, onFilterChange, allCategories }) => {
  const activeItems = items.filter(item => !item.isResolved);

  return (
    <div>
      <h2>Semua Item Aktif</h2>
      <FilterBar 
        filters={filters} 
        onFilterChange={onFilterChange}
        allCategories={allCategories}
      />
      {activeItems.length > 0 ? (
        activeItems.map(item => (
          <ItemCard key={item.id} item={item} onToggleResolved={onToggleResolved} />
        ))
      ) : (
        <p>Tidak ada item aktif yang cocok dengan filter Anda.</p>
      )}
    </div>
  );
};
export default HomePage;