import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Language } from '../lib/translations';

export type UserRole = 'farmer' | 'buyer' | 'exporter' | null;

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  state?: string;
  phone?: string;
}

interface AppContextType {
  lang: Language;
  setLang: (l: Language) => void;
  user: User | null;
  setUser: (u: User | null, token?: string) => void;
  isLoggedIn: boolean;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>('en');
  const [user, setUserState] = useState<User | null>(() => {
    try {
      const stored = localStorage.getItem('nu_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  function setUser(u: User | null, token?: string) {
    if (u) {
      localStorage.setItem('nu_user', JSON.stringify(u));
      if (token) localStorage.setItem('nu_token', token);
    } else {
      localStorage.removeItem('nu_user');
      localStorage.removeItem('nu_token');
    }
    setUserState(u);
  }

  return (
    <AppContext.Provider value={{ lang, setLang, user, setUser, isLoggedIn: !!user }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
