// src/components/FilterBar.tsx
import React from 'react';
import './FilterBar.css';

interface FilterProps {
  filters: {
    searchTerm: string;
    sortOrder: string;
    categoryFilter: string;
  };
  onFilterChange: (name: string, value: string) => void;
  allCategories: string[];
}

const FilterBar: React.FC<FilterProps> = ({ filters, onFilterChange, allCategories }) => {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    onFilterChange(e.target.name, e.target.value);
  };

  return (
    <div className="filter-bar-container">
      <input
        type="text"
        name="searchTerm"
        placeholder="Cari nama barang atau deskripsi..."
        value={filters.searchTerm}
        onChange={handleInputChange}
        className="filter-search-bar"
      />
      <div className="filter-dropdowns">
        <select
          name="sortOrder"
          value={filters.sortOrder}
          onChange={handleInputChange}
          className="filter-select"
        >
          <option value="terbaru">Urutkan: Terbaru</option>
          <option value="terlama">Urutkan: Terlama</option>
        </select>
        <select
          name="categoryFilter"
          value={filters.categoryFilter}
          onChange={handleInputChange}
          className="filter-select"
        >
          <option value="semua">Semua Tipe Barang</option>
          {allCategories.map(category => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
export default FilterBar;