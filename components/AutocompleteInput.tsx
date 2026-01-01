
import React, { useState, useEffect, useRef } from 'react';
import { GeoItem } from '../types';

interface AutocompleteInputProps {
  label: string;
  value: string;
  onSelect: (item: GeoItem) => void;
  fetchItems: () => Promise<GeoItem[]>;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
}

export const AutocompleteInput: React.FC<AutocompleteInputProps> = ({
  label, value, onSelect, fetchItems, placeholder, disabled, required
}) => {
  const [items, setItems] = useState<GeoItem[]>([]);
  const [filtered, setFiltered] = useState<GeoItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState(value);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!disabled) {
      fetchItems().then(setItems).catch(() => setItems([]));
    }
  }, [disabled, fetchItems]);

  useEffect(() => {
    setSearchTerm(value);
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const term = e.target.value;
    setSearchTerm(term);
    setIsOpen(true);
    
    if (term.trim() === '') {
      setFiltered([]);
    } else {
      const results = items.filter(item => 
        item.name.toLowerCase().includes(term.toLowerCase())
      ).slice(0, 10);
      setFiltered(results);
    }
  };

  const handlePick = (item: GeoItem) => {
    onSelect(item);
    setSearchTerm(item.name);
    setIsOpen(false);
  };

  return (
    <div className="mb-4 relative" ref={containerRef}>
      <label className="block text-sm font-medium text-slate-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type="text"
        value={searchTerm}
        onChange={handleSearch}
        onFocus={() => setIsOpen(true)}
        placeholder={disabled ? `Pilih data sebelumnya dahulu...` : placeholder}
        disabled={disabled}
        className={`mt-1 block w-full rounded-lg border-slate-300 shadow-sm focus:border-[#800000] focus:ring-[#800000]/20 sm:text-sm transition duration-200 border p-2.5 ${disabled ? 'bg-slate-100 opacity-60' : 'bg-white'}`}
      />
      {isOpen && filtered.length > 0 && (
        <ul className="absolute z-[60] mt-1 w-full bg-white shadow-xl max-h-60 rounded-lg py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm border border-slate-200">
          {filtered.map((item) => (
            <li
              key={item.id}
              onClick={() => handlePick(item)}
              className="cursor-pointer select-none relative py-2.5 pl-3 pr-9 hover:bg-[#800000] hover:text-white text-slate-900 transition"
            >
              {item.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
