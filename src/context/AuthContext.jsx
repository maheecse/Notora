import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase/config.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tick, setTick] = useState(0);

  useEffect(
    () =>
      onAuthStateChanged(auth, (u) => {
        setUser(u);
        setLoading(false);
      }),
    [],
  );

  // Reload user info, then force a fresh ID token so Firestore sees email_verified = true.
  async function refresh() {
    const u = auth.currentUser;
    if (!u) return null;
    await u.reload();
    await u.getIdToken(true);
    setTick((t) => t + 1);
    return u;
  }

  return (
    <AuthContext.Provider value={{ user, loading, refresh, tick }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
