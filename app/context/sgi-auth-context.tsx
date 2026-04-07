import { createContext, useContext, useState, useCallback } from 'react';
import type { ReactNode } from 'react';
import { useNavigate } from 'react-router';

type Role = 'admin' | 'member';

interface SgiAuthState {
  readonly isLoggedIn: boolean;
  readonly role: Role;
  readonly userName: string;
  readonly userInitials: string;
}

interface SgiAuthActions {
  readonly login: (role: Role) => void;
  readonly logout: () => void;
}

type SgiAuthContextValue = SgiAuthState & SgiAuthActions;

const INITIAL_STATE: SgiAuthState = {
  isLoggedIn: false,
  role: 'admin',
  userName: '',
  userInitials: '',
};

const PROFILES: Record<Role, { userName: string; userInitials: string }> = {
  admin: { userName: 'Dona Anita', userInitials: 'DA' },
  member: { userName: 'Carlos Auxiliar', userInitials: 'CA' },
};

const SgiAuthContext = createContext<SgiAuthContextValue | null>(null);

export function SgiAuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<SgiAuthState>(INITIAL_STATE);
  const navigate = useNavigate();

  const login = useCallback(
    (role: Role) => {
      const profile = PROFILES[role];
      setState({
        isLoggedIn: true,
        role,
        userName: profile.userName,
        userInitials: profile.userInitials,
      });
      navigate('/dashboard', { replace: true });
    },
    [navigate],
  );

  const logout = useCallback(() => {
    setState(INITIAL_STATE);
    navigate('/', { replace: true });
  }, [navigate]);

  return (
    <SgiAuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </SgiAuthContext.Provider>
  );
}

export function useSgiAuth(): SgiAuthContextValue {
  const context = useContext(SgiAuthContext);
  if (!context) {
    throw new Error('useSgiAuth must be used within SgiAuthProvider');
  }
  return context;
}
