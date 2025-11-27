// AuthContext.tsx
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

type LocalUser = {
  email: string;
  password: string;
};

type AuthContextType = {
  isLoggedIn: boolean;
  currentUser: LocalUser | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  register: (
    email: string,
    password: string
  ) => Promise<{ ok: boolean; error?: string }>;
};

const STORAGE_KEY = "@local_users";

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<LocalUser[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<LocalUser | null>(null);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) {
          setUsers(JSON.parse(saved));
        } else {
          const defaultUsers: LocalUser[] = [
            { email: "admin@sams.com", password: "123456" },
          ];
          setUsers(defaultUsers);
          await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(defaultUsers));
        }
      } catch (e) {
        console.warn("No se pudieron cargar usuarios locales", e);
      }
    };

    loadUsers();
  }, []);

  const saveUsers = async (newUsers: LocalUser[]) => {
    setUsers(newUsers);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newUsers));
    } catch (e) {
      console.warn("No se pudieron guardar usuarios locales", e);
    }
  };

  const value = useMemo(
    () => ({
      isLoggedIn,
      currentUser,
      login: (email: string, password: string) => {
        const cleanEmail = email.trim().toLowerCase();
        const user = users.find(
          (u) =>
            u.email.trim().toLowerCase() === cleanEmail &&
            u.password === password
        );

        if (user) {
          setIsLoggedIn(true);
          setCurrentUser(user);
          return true;
        }
        return false;
      },
      logout: () => {
        setIsLoggedIn(false);
        setCurrentUser(null);
      },
      register: async (email: string, password: string) => {
        const cleanEmail = email.trim().toLowerCase();

        if (!cleanEmail || !password) {
          return { ok: false, error: "Correo y contraseña son obligatorios." };
        }

        if (
          users.some(
            (u) => u.email.trim().toLowerCase() === cleanEmail.toLowerCase()
          )
        ) {
          return { ok: false, error: "Ese correo ya está registrado." };
        }

        const newUser: LocalUser = { email: cleanEmail, password };
        const newUsers = [...users, newUser];
        await saveUsers(newUsers);

        return { ok: true };
      },
    }),
    [isLoggedIn, currentUser, users]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
