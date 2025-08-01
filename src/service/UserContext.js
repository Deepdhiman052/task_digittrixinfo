import React, { createContext, useState, useEffect, useCallback } from 'react';
import { USERS_API } from '../constants';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const favorites = users.filter(item => item.isFavorite);

  const toggleFavorite = _user => {
    setUsers(prev =>
      prev.map(user =>
        user.id === _user.id ? { ...user, isFavorite: !user.isFavorite } : user,
      ),
    );
  };

 useEffect(() => {
  const fetchData = async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    try {
      const res = await fetch(`${USERS_API}?page=${page}`);
      const jsonData = await res.json();

      const newUsers = jsonData.data || [];

      if (newUsers.length === 0) {
        setHasMore(false);
      } else {
        setUsers(prev => [
          ...prev,
          ...newUsers.map(user => ({ ...user, isFavorite: false })),
        ]);
      }
    } catch (err) {
      console.error('Failed to fetch users:', err.message);
    } finally {
      setLoading(false);
    }
  };

  fetchData();
}, [page]);

  return (
    <UserContext.Provider
      value={{
        users,
        setUsers,
        page,
        setPage,
        loading,
        hasMore,
        favorites,
        toggleFavorite,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
