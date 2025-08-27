import { auth } from "@/lib/firebase";
import {
  createUserDocument,
  getUserData,
  signIn,
  signOut,
  signUp,
} from "@/services/authService";
import { User } from "@/types/User";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { User as FirebaseUser, onAuthStateChanged } from "firebase/auth";
import React, { createContext, useContext, useEffect, useState } from "react";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadingTimeout = setTimeout(() => {
      setLoading(false);
    }, 10000);
    const unsubscribe = onAuthStateChanged(
      auth,
      async (firebaseUser: FirebaseUser | null) => {
        clearTimeout(loadingTimeout);

        try {
          if (firebaseUser) {
            const userData = await getUserData(firebaseUser);
            if (userData) {
              setUser(userData);
              await AsyncStorage.setItem("user", JSON.stringify(userData));
            } else {
              const newUser = await createUserDocument(firebaseUser);
              setUser(newUser);
              await AsyncStorage.setItem("user", JSON.stringify(newUser));
            }
          } else {
            setUser(null);
            await AsyncStorage.removeItem("user");
          }
        } catch (error) {
          console.error(error);
          setUser(null);
          await AsyncStorage.removeItem("user");
        } finally {
          setLoading(false);
        }
      }
    );

    return () => {
      clearTimeout(loadingTimeout);
      unsubscribe();
    };
  }, []);

  const handleSignIn = async (email: string, password: string) => {
    try {
      setLoading(true);
      await signIn(email, password);
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  const handleSignUp = async (email: string, password: string) => {
    try {
      setLoading(true);
      await signUp(email, password);
    } catch (error) {
      console.error(error);
      setLoading(false);
      throw error;
    }
  };

  const handleSignOut = async () => {
    try {
      setLoading(true);
      await signOut();
    } catch (error) {
      console.error(error);
      setLoading(false);
      throw error;
    }
  };

  const value = {
    user,
    loading,
    signIn: handleSignIn,
    signUp: handleSignUp,
    signOut: handleSignOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
