import { useState, useEffect } from 'react';
import { useApi } from './useApi';

interface User {
  id: string;
  username: string;
  email: string;
}

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const api = useApi();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await api.get('/api/users/me');
        setUser(data);
      } catch (err) {
        setError('Failed to fetch user data');
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [api]);

  const login = async (username: string, password: string) => {
    setLoading(true);
    try {
      const data = await api.post('/api/auth/login', { username, password });
      setUser(data);
    } catch (err) {
      setError('Login failed');
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await api.post('/api/auth/logout');
      setUser(null);
    } catch (err) {
      setError('Logout failed');
    } finally {
      setLoading(false);
    }
  };

  return { user, loading, error, login, logout };
};