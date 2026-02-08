import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useNavigate } from '@tanstack/react-router';
import { LogIn, Loader2, Shield, BookOpen, Upload } from 'lucide-react';
import { useEffect } from 'react';

export default function Login() {
  const { login, identity, isLoggingIn } = useInternetIdentity();
  const navigate = useNavigate();

  useEffect(() => {
    if (identity) {
      navigate({ to: '/notes' });
    }
  }, [identity, navigate]);

  return (
    <div className="container max-w-4xl py-12">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-6">
          <div>
            <h1 className="text-4xl font-bold mb-4">
              Welcome to
              <span className="block bg-gradient-to-r from-primary to-chart-1 bg-clip-text text-transparent">
                EngiNotes
              </span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Sign in to access your personalized notes library, upload content, and join our student community.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <BookOpen className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Browse & Download</h3>
                <p className="text-sm text-muted-foreground">
                  Access thousands of engineering notes across all branches and semesters.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-lg bg-chart-1/10 flex items-center justify-center shrink-0">
                <Upload className="h-5 w-5 text-chart-1" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Upload & Share</h3>
                <p className="text-sm text-muted-foreground">
                  Contribute your notes and help fellow students succeed.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-lg bg-chart-2/10 flex items-center justify-center shrink-0">
                <Shield className="h-5 w-5 text-chart-2" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Secure & Private</h3>
                <p className="text-sm text-muted-foreground">
                  Your data is protected with blockchain-based authentication.
                </p>
              </div>
            </div>
          </div>
        </div>

        <Card className="border-2">
          <CardHeader>
            <CardTitle>Sign In</CardTitle>
            <CardDescription>
              Use Internet Identity for secure, passwordless authentication
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              onClick={login} 
              disabled={isLoggingIn}
              className="w-full gap-2"
              size="lg"
            >
              {isLoggingIn ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Signing In...
                </>
              ) : (
                <>
                  <LogIn className="h-5 w-5" />
                  Sign In with Internet Identity
                </>
              )}
            </Button>
            <p className="text-xs text-muted-foreground mt-4 text-center">
              New to Internet Identity? You'll be guided through a quick setup process.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
