import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // { email, role }

  const login = (email) => {
    if (email === 'admin@carrent.com') {
      setUser({ email, role: 'admin' });
      return 'admin';
    }
    if (email === 'user@site.com') {
      setUser({ email, role: 'user' });
      return 'user';
    }
    return null;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);