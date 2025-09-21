import { useLocalStorage } from './useLocalStorage';
import type { User, AuthState } from '../types';

export function useAuth() {
  const [authState, setAuthState] = useLocalStorage<AuthState>('auth', {
    user: null,
    isAuthenticated: false,
  });

  const login = (email: string, password: string, monthlyIncome: number) => {
    const user: User = { email, password, monthlyIncome };
    setAuthState({ user, isAuthenticated: true });
  };

  const logout = () => {
    setAuthState({ user: null, isAuthenticated: false });
  };

  return {
    user: authState.user,
    isAuthenticated: authState.isAuthenticated,
    login,
    logout,
  };
}