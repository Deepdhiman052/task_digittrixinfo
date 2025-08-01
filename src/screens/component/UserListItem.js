import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';
import UserCard from '../../components/UserCard';


const UserListItem = ({ item, onToggleFavorite }) => {
  if (item.type === 'full') {
    const user = item.data[0];
    return (
      <UserCard
        user={user}
        isFavorite={user.isFavorite}
        onToggleFavorite={()=>onToggleFavorite(user)}
        type="full"
      />
    );
  }

  if (item.type === 'row') {
    return (
      <View style={styles.row}>
        {item.data.map(user => (
          <UserCard
            key={user.id}
            user={user}
            isFavorite={user.isFavorite}
            onToggleFavorite={()=>onToggleFavorite(user)}
            type="half"
          />
        ))}
      </View>
    );
  }

  return null;
};

// Styles for row layout
const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 8,
    gap: 10,
  },
});

// Memoize the component to prevent unnecessary re-renders
export default memo(UserListItem);
