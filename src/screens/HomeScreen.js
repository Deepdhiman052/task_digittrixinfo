import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import RNInput from '../components/RNInput';
import { UserContext } from '../service/UserContext';
import { FormatData } from '../utils/FormatData';
import UserListItem from './component/UserListItem';

const HomeScreen = () => {
  const [searchText, setSearchText] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const { users, setPage, loading, hasMore, toggleFavorite } =
    useContext(UserContext);

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchText);
    }, 500);
    return () => clearTimeout(handler);
  }, [searchText]);

  // Toggle favorite using context functions

  // Render each user item with favorite info and toggle handler
  const renderData = useCallback(
    ({ item }) => (
      <UserListItem item={item} onToggleFavorite={toggleFavorite} />
    ),
    [toggleFavorite],
  );

  // Filter users based on debounced search text
  const filteredUsers = useMemo(() => {
    return users.filter(user =>
      `${user.first_name} ${user.last_name}`
        .toLowerCase()
        .includes(debouncedSearch.toLowerCase()),
    );
  }, [users, debouncedSearch]);

  // Format data for UI layout
  const layoutData = useMemo(() => FormatData(filteredUsers), [filteredUsers]);

  return (
    <View style={styles.container}>
        <RNInput
          value={searchText}
          onChangeText={setSearchText}
          placeholder="Search..."
        />

      <FlatList
        data={layoutData}
        keyExtractor={(_, index) => index.toString()}
        renderItem={renderData}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No users found.</Text>
        }
        showsVerticalScrollIndicator={false}
        onEndReachedThreshold={0.5}
        onEndReached={() => {
          if (!loading && hasMore) {
              setPage(prev => prev + 1);
          }
        }}
      />
    </View>
  );
};

export default HomeScreen;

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
