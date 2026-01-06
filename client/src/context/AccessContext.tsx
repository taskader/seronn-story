import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';

interface AccessContextValue {
  hasAccess: boolean;
  accessToken: string | null;
  grantAccess: (token: string) => void;
  revokeAccess: () => void;
  checkAccess: () => boolean;
}

const AccessContext = createContext<AccessContextValue | null>(null);

const ACCESS_KEY = 'dayrade_access_token';
const ACCESS_EXPIRY_KEY = 'dayrade_access_expiry';
const ACCESS_DURATION_DAYS = 30;

interface AccessProviderProps {
  children: ReactNode;
}

export function AccessProvider({ children }: AccessProviderProps) {
  const [hasAccess, setHasAccess] = useState(false);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  const checkAccess = useCallback(() => {
    const token = localStorage.getItem(ACCESS_KEY);
    const expiry = localStorage.getItem(ACCESS_EXPIRY_KEY);
    
    if (!token || !expiry) {
      return false;
    }
    
    const expiryDate = new Date(expiry);
    if (expiryDate <= new Date()) {
      localStorage.removeItem(ACCESS_KEY);
      localStorage.removeItem(ACCESS_EXPIRY_KEY);
      return false;
    }
    
    return true;
  }, []);

  const grantAccess = useCallback((token: string) => {
    const expiry = new Date();
    expiry.setDate(expiry.getDate() + ACCESS_DURATION_DAYS);
    
    localStorage.setItem(ACCESS_KEY, token);
    localStorage.setItem(ACCESS_EXPIRY_KEY, expiry.toISOString());
    setAccessToken(token);
    setHasAccess(true);
  }, []);

  const revokeAccess = useCallback(() => {
    localStorage.removeItem(ACCESS_KEY);
    localStorage.removeItem(ACCESS_EXPIRY_KEY);
    setAccessToken(null);
    setHasAccess(false);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem(ACCESS_KEY);
    if (checkAccess()) {
      setAccessToken(token);
      setHasAccess(true);
    }
  }, [checkAccess]);

  return (
    <AccessContext.Provider value={{ hasAccess, accessToken, grantAccess, revokeAccess, checkAccess }}>
      {children}
    </AccessContext.Provider>
  );
}

export function useAccess() {
  const context = useContext(AccessContext);
  if (!context) {
    throw new Error('useAccess must be used within an AccessProvider');
  }
  return context;
}

interface ProtectedRouteProps {
  children: ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { hasAccess } = useAccess();
  
  if (!hasAccess) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <h1 className="text-3xl font-bold text-white mb-4">Access Required</h1>
          <p className="text-white/60 mb-6">
            This content requires partner access. Please request access to view internal materials.
          </p>
          <a 
            href="/apply" 
            className="inline-block bg-cyan-500 hover:bg-cyan-400 text-black font-semibold px-6 py-3 rounded-md"
            data-testid="link-request-access"
          >
            Request Access
          </a>
        </div>
      </div>
    );
  }
  
  return <>{children}</>;
}
