"use client";

import React, { createContext, useContext, useState, useMemo } from 'react';
import type { User, Role } from '@/types';
import { users } from '@/lib/data';

type AppContextType = {
  user: User;
  setUser: (user: User) => void;
  users: User[];
  hasPermission: (requiredRole: Role) => boolean;
};

const AppContext = createContext<AppContextType | null>(null);

const roleHierarchy: Record<Role, number> = {
  'Viewer': 0,
  'Analyst': 1,
  'Admin': 2,
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User>(users[0]); // Default to Admin

  const hasPermission = (requiredRole: Role) => {
    const currentUserLevel = roleHierarchy[currentUser.role];
    const requiredLevel = roleHierarchy[requiredRole];
    return currentUserLevel >= requiredLevel;
  };

  const contextValue = useMemo(() => ({
    user: currentUser,
    setUser: setCurrentUser,
    users,
    hasPermission,
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [currentUser]);

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
