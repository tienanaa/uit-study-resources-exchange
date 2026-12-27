import { useState } from 'react';
import { AuthContext } from './useAuth';

const STORAGE_KEY = 'studex_uit_user';

function getInitials(name) {
  const parts = String(name || 'SV')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'SV';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Global Figma "Overlay - Yêu cầu đăng nhập" state
  const [authPrompt, setAuthPrompt] = useState(null); // { redirectTo, description }

  function signIn(profile) {
    const fullName = profile?.fullName || 'Anh Kỳ';
    const nextUser = {
      email: profile?.email || '22520001@gm.uit.edu.vn',
      fullName,
      initials: getInitials(fullName),
    };
    setUser(nextUser);
    setAuthPrompt(null);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
    } catch {
      // ignore storage errors
    }
  }

  function signOut() {
    setUser(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  }

  function openAuthPrompt(
    redirectTo = '/products',
    description = 'Vui lòng đăng nhập tài khoản Studex UIT để đăng bài bán hoặc lưu nhu cầu tìm sách của bạn.'
  ) {
    setAuthPrompt({ redirectTo, description });
  }

  function closeAuthPrompt() {
    setAuthPrompt(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: Boolean(user),
        signIn,
        signOut,
        authPrompt,
        openAuthPrompt,
        closeAuthPrompt,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
