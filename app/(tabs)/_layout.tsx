// app/_layout.tsx
import { AuthContext } from "@/AuthContext";
import { Stack } from "expo-router";
import { useMemo, useState } from "react";

const LOCAL_USER = {
  email: "admin@sams.com",
  password: "123456",
};

export default function RootLayout() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const authContextValue = useMemo(
    () => ({
      isLoggedIn,
      login: (email: string, password: string) => {
        const isValid =
          email.trim().toLowerCase() === LOCAL_USER.email.toLowerCase() &&
          password === LOCAL_USER.password;

        if (isValid) {
          setIsLoggedIn(true);
        }

        return isValid;
      },
      logout: () => {
        setIsLoggedIn(false);
      },
    }),
    [isLoggedIn]
  );

  return (
    <AuthContext.Provider value={authContextValue}>
      <Stack screenOptions={{ headerShown: false }}>
        {/* index usa el mismo componente que login */}
        <Stack.Screen name="index" />
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />
        <Stack.Screen name="(tabs)" />
      </Stack>
    </AuthContext.Provider>
  );
}
