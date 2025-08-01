import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const UserCard = ({
  user,
  isFavorite,
  onToggleFavorite,
  type = 'full',
}) => {
  const isHalf = type === 'half';

  return (
    <TouchableOpacity
      onPress={() => onToggleFavorite(user.id)}
      style={[isHalf ? styles.halfCard : styles.fullCard, isFavorite && styles.favoriteCard]}
    >
      <Image
        source={{ uri: user.avatar }}
        style={isHalf ? styles.avatarSmall : styles.avatar}
      />
      <View style={isHalf ? styles.halfInfo : { marginLeft: 10 }}>
        <Text style={styles.nameText}>
          {user.first_name} {user.last_name}
        </Text>
        <Text style={styles.emailText}>{user.email}</Text>
      </View>
      <Text
        style={[
          isHalf ? styles.favoriteTextSmall : styles.favoriteText,
          { color: isFavorite ? '#FFD700' : 'black' },
        ]}
      >
        {isFavorite ? '★' : '☆'}
      </Text>
    </TouchableOpacity>
  );
};

export default UserCard;

const styles = StyleSheet.create({
  fullCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#f2f2f2',
    marginVertical: 10,
    position: 'relative',
  },
  halfCard: {
    width: '48%',
    backgroundColor: '#f2f2f2',
    padding: 12,
    borderRadius: 16,
    marginBottom: 10,
    position: 'relative',
    alignItems: 'center',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  avatarSmall: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    marginBottom: 10,
  },
  halfInfo: {
    alignItems: 'center',
  },
  nameText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    textAlign: 'center',
  },
  emailText: {
    fontSize: 13,
    color: '#666',
    textAlign: 'center',
    marginTop: 4,
  },
  favoriteCard: {
    backgroundColor: '#e8f0ff',
  },
  favoriteText: {
    position: 'absolute',
    right: 12,
    top: 12,
    fontSize: 22,
  },
  favoriteTextSmall: {
    position: 'absolute',
    right: 12,
    top: 10,
    fontSize: 18,
  },
});

