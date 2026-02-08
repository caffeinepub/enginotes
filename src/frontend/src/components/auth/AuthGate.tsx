import { ReactNode } from 'react';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { useGetCallerProfile } from '../../hooks/useQueries';
import { Navigate } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

interface AuthGateProps {
  children: ReactNode;
}

export default function AuthGate({ children }: AuthGateProps) {
  const { identity, login, isInitializing, isLoggingIn } = useInternetIdentity();
  const { data: profile, isLoading: profileLoading, isFetched } = useGetCallerProfile();

  const isAuthenticated = !!identity;

  if (isInitializing || isLoggingIn) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  // Show profile setup if needed
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && profile === null;

  if (showProfileSetup) {
    return (
      <div className="container max-w-2xl py-12">
        <Card>
          <CardHeader>
            <CardTitle>Welcome! Let's set up your profile</CardTitle>
            <CardDescription>
              Please complete your profile to start uploading and downloading notes.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => window.location.href = '/profile'}>
              Complete Profile
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <>{children}</>;
}
