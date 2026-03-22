/**
 * AuthContext — Global auth state management
 * Provides user state and auth methods throughout the app
 */
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../../types';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: true,
  isAuthenticated: false,
  setUser: () => {},
});

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // TODO: Subscribe to Firebase auth state changes
    // const unsubscribe = auth().onAuthStateChanged(async (firebaseUser) => {
    //   if (firebaseUser) {
    //     setUser({ uid: firebaseUser.uid, email: firebaseUser.email, ... });
    //   } else {
    //     setUser(null);
    //   }
    //   setIsLoading(false);
    // });
    // return unsubscribe;

    setIsLoading(false);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user && !!user.isPhoneVerified,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
