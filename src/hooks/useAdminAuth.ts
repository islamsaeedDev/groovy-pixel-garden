import { useAuth, useUser } from '@clerk/react';
import { useQuery } from '@tanstack/react-query';
import { apiRequest } from '@/lib/api';

interface RoleResponse {
  authenticated: boolean;
  userId: string | null;
  isAdmin: boolean;
}

export function useAdminAuth() {
  const { isLoaded, isSignedIn, getToken, userId } = useAuth();
  const { user } = useUser();

  const { data, isLoading, error } = useQuery({
    queryKey: ['admin-role', userId],
    enabled: Boolean(isLoaded && isSignedIn && userId),
    staleTime: 5 * 60 * 1000,
    retry: false,
    queryFn: async () => {
      const token = await getToken();
      return apiRequest<RoleResponse>('/api/auth/role', { token });
    },
  });

  return {
    isLoaded,
    isSignedIn: Boolean(isSignedIn),
    isCheckingRole: Boolean(isSignedIn && isLoading),
    isAdmin: Boolean(data?.isAdmin),
    email: user?.primaryEmailAddress?.emailAddress ?? null,
    error,
  };
}
