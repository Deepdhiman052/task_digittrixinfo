import React, { useContext, useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import RNInput from '../components/RNInput';
import { UserContext } from '../service/UserContext';
import { FormatData } from '../utils/FormatData';
import UserListItem from './component/UserListItem';

const FavoritesScreen = () => {
  const [searchText, setSearchText] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const { favorites, toggleFavorite } = useContext(UserContext);
  console.log('favorites', favorites);

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchText);
    }, 400);
    return () => clearTimeout(handler);
  }, [searchText]);

  // Filter favorites based on search text
  const filteredFavorites = useMemo(() => {
    return favorites.filter(user =>
      `${user.first_name} ${user.last_name}`
        .toLowerCase()
        .includes(debouncedSearch.toLowerCase()),
    );
  }, [favorites, debouncedSearch]);

  // Format data for layout
  const layoutData = useMemo(
    () => FormatData(filteredFavorites),
    [filteredFavorites],
  );

  return (
    <View style={styles.container}>
      <RNInput
        value={searchText}
        onChangeText={setSearchText}
        placeholder="Search favorites..."
      />

      <FlatList
        data={layoutData}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => (
          <UserListItem item={item} onToggleFavorite={toggleFavorite} />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No favorite users found.</Text>
        }
        showsVerticalScrollIndicator={false}
        

      />
    </View>
  );
};

export default FavoritesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: 'white',
  },
  emptyText: {
    marginTop: 50,
    textAlign: 'center',
    fontSize: 16,
    color: 'gray',
  },
});
