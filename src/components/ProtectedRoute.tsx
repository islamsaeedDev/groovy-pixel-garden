import { Navigate, useNavigate } from 'react-router-dom';
import { useClerk } from '@clerk/react';
import { ShieldAlert, ArrowLeft, LogOut } from 'lucide-react';
import LoadingSpinner from './LoadingSpinner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAdminAuth } from '@/hooks/useAdminAuth';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const hasClerkKey = Boolean(import.meta.env.VITE_CLERK_PUBLISHABLE_KEY);

const ClerkProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { isLoaded, isSignedIn, isCheckingRole, isAdmin, email, error } = useAdminAuth();
  const { signOut } = useClerk();
  const navigate = useNavigate();

  if (!isLoaded || isCheckingRole) {
    return <LoadingSpinner />;
  }

  if (!isSignedIn) {
    return <Navigate to="/auth" replace />;
  }

  if (error || !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <ShieldAlert className="h-5 w-5 text-destructive" />
              {error ? 'Unable to Verify Admin Access' : 'Admin Access Required'}
            </CardTitle>
            <CardDescription>
              {error
                ? 'Could not reach /api/auth/role. On local dev, run "vercel dev" so API routes are active.'
                : `Signed in as ${email ?? 'current user'}, which does not have admin permissions.`}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex gap-2">
            <Button variant="outline" className="flex-1" onClick={() => navigate('/')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Portfolio
            </Button>
            <Button
              variant="destructive"
              className="flex-1"
              onClick={() => signOut({ redirectUrl: '/' })}
            >
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </CardContent>
        </Card>
      </div>
    );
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
