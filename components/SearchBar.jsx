// components/SearchBar.jsx
import { Feather } from '@expo/vector-icons';
import React, { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

export default function SearchBar({ placeholder = "Search vets...", onSearch }) {
  const [query, setQuery] = useState('');

  const handleChange = (text) => {
    setQuery(text);
    if (onSearch) {
      onSearch(text); // Send typed text to parent
    }
  };

  return (
    <View style={styles.container}>
      <Feather name="search" size={20} color="#999" style={styles.icon} />
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        value={query}
        onChangeText={handleChange}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    paddingHorizontal: 10,
    marginVertical: 10,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    height: 40,
    fontSize: 16,
  },
});
