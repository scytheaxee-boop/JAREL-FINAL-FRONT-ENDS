// src/App.tsx
import React, { useState, useMemo } from 'react';
import { Routes, Route } from 'react-router-dom';
import type { LostFoundItem } from './types';
import { ITEM_CATEGORIES } from './constants';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import LostItemsPage from './pages/LostItemsPage';
import FoundItemsPage from './pages/FoundItemsPage';
import ReportItemPage from './pages/ReportItemPage';
import ItemDetailPage from './pages/ItemDetailPage';
import DiscoveredItemsPage from './pages/DiscoveredItemsPage';
import ReceivedItemsPage from './pages/ReceivedItemsPage';

interface FilterState {
  searchTerm: string;
  sortOrder: string;
  categoryFilter: string;
}

const App: React.FC = () => {
  const [items, setItems] = useState<LostFoundItem[]>([]);
  const [filters, setFilters] = useState<FilterState>({
    searchTerm: '',
    sortOrder: 'terbaru',
    categoryFilter: 'semua',
  });

  const handleFilterChange = (name: string, value: string) => {
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const processedItems = useMemo(() => {
    let filtered = [...items];
    if (filters.searchTerm) {
      const searchTermLower = filters.searchTerm.toLowerCase();
      filtered = filtered.filter(item =>
        item.itemName.toLowerCase().includes(searchTermLower) ||
        item.description.toLowerCase().includes(searchTermLower)
      );
    }
    if (filters.categoryFilter !== 'semua') {
      filtered = filtered.filter(item => item.itemCategory === filters.categoryFilter);
    }
    filtered.sort((a, b) => {
      const dateA = new Date(a.eventDate).getTime();
      const dateB = new Date(b.eventDate).getTime();
      return filters.sortOrder === 'terbaru' ? dateB - dateA : dateA - dateB;
    });
    return filtered;
  }, [items, filters]);

  const handleAddItem = (newItemData: Omit<LostFoundItem, 'id' | 'isResolved' | 'datePosted'>) => {
    const newItem: LostFoundItem = {
      ...newItemData,
      id: Date.now().toString(),
      isResolved: false,
      datePosted: new Date().toISOString().split('T')[0],
    };
    setItems(prevItems => [newItem, ...prevItems]);
  };
  
  const handleToggleResolved = (id: string) => {
    setItems(prevItems =>
      prevItems.map(item => {
        if (item.id === id) {
          return { ...item, isResolved: !item.isResolved };
        }
        return item;
      })
    );
  };

  const handleDeleteItem = (id: string) => {
    setItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const filterProps = {
    filters,
    onFilterChange: handleFilterChange,
    allCategories: ITEM_CATEGORIES,
  };

  return (
    <div style={{ padding: '20px', maxWidth: '960px', margin: '0 auto' }}>
      <h1>Lost & Found App 🕵️</h1>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage items={processedItems} onToggleResolved={handleToggleResolved} {...filterProps} />} />
        <Route path="/lost" element={<LostItemsPage items={processedItems} onToggleResolved={handleToggleResolved} {...filterProps} />} />
        <Route path="/found" element={<FoundItemsPage items={processedItems} onToggleResolved={handleToggleResolved} {...filterProps} />} />
        <Route path="/discovered" element={<DiscoveredItemsPage items={processedItems} onToggleResolved={handleToggleResolved} {...filterProps} />} />
        <Route path="/received" element={<ReceivedItemsPage items={processedItems} onToggleResolved={handleToggleResolved} {...filterProps} />} />
        <Route path="/report" element={<ReportItemPage onAddItem={handleAddItem} />} />
        
        <Route 
          path="/item/:itemId" 
          element={<ItemDetailPage items={items} onDeleteItem={handleDeleteItem} />} 
        />
      </Routes>
    </div>
  );
};
export default App;