import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@clerk/clerk-react';
import LoadingSpinner from './LoadingSpinner';
import { apiRequest } from '@/lib/api';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const hasClerkKey = Boolean(import.meta.env.VITE_CLERK_PUBLISHABLE_KEY);

const ClerkProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { isLoaded, isSignedIn, getToken } = useAuth();
  const [checkingRole, setCheckingRole] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    let active = true;

    const verifyAdmin = async () => {
      if (!isLoaded) return;
      if (!isSignedIn) {
        if (active) {
          setIsAdmin(false);
          setCheckingRole(false);
        }
        return;
      }

      try {
        const token = await getToken();
        const data = await apiRequest<{ isAdmin: boolean }>('/api/auth/role', { token });
        if (active) {
          setIsAdmin(Boolean(data.isAdmin));
        }
      } catch (error) {
        console.error('Error checking admin role:', error);
        if (active) setIsAdmin(false);
      } finally {
        if (active) setCheckingRole(false);
      }
    };

    verifyAdmin();
    return () => {
      active = false;
    };
  }, [isLoaded, isSignedIn, getToken]);

  if (!isLoaded || checkingRole) {
    return <LoadingSpinner />;
  }

  if (!isSignedIn) {
    return <Navigate to="/auth" replace />;
  }

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  if (!hasClerkKey) {
    return <Navigate to="/auth" replace />;
  }
  return <ClerkProtectedRoute>{children}</ClerkProtectedRoute>;
};

export default ProtectedRoute;
