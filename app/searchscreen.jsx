// app/searchscreen.jsx
import React, { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import SearchBar from '../components/SearchBar';
import { vetsData } from '../services/api';

export default function SearchScreen() {
  const [vets, setVets] = useState([]);
  const [filteredVets, setFilteredVets] = useState([]);

  useEffect(() => {
    setVets(vetsData);          
    setFilteredVets(vetsData);  
  }, []);

  const handleSearch = (text) => {
    const filtered = vets.filter(vet =>
      vet.name.toLowerCase().includes(text.toLowerCase())
    );
    setFilteredVets(filtered);
  };

  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: '#f9f9f9' }}>
      <SearchBar onSearch={handleSearch} /> {/* Render the search bar */}

      <FlatList
        data={filteredVets}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <vetcard vet={item} />}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
