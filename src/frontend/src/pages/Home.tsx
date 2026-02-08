import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useNavigate } from '@tanstack/react-router';
import { BookOpen, Upload, Star, Shield, Zap, Users } from 'lucide-react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';

export default function Home() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-muted/20 to-background">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="container relative py-20 md:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block">
                <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium">
                  For Engineering Students
                </span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Your Ultimate
                <span className="block bg-gradient-to-r from-primary via-chart-1 to-chart-2 bg-clip-text text-transparent">
                  EngiNotes
                </span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl">
                Access thousands of engineering notes, share your knowledge, and ace your exams. 
                Free and premium content curated by students, for students.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button 
                  size="lg" 
                  onClick={() => navigate({ to: '/notes' })}
                  className="gap-2"
                >
                  <BookOpen className="h-5 w-5" />
                  Browse Notes
                </Button>
                {isAuthenticated ? (
                  <Button 
                    size="lg" 
                    variant="outline"
                    onClick={() => navigate({ to: '/upload' })}
                    className="gap-2"
                  >
                    <Upload className="h-5 w-5" />
                    Upload Notes
                  </Button>
                ) : (
                  <Button 
                    size="lg" 
                    variant="outline"
                    onClick={() => navigate({ to: '/login' })}
                  >
                    Get Started
                  </Button>
                )}
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-chart-1/20 rounded-3xl blur-3xl" />
              <img 
                src="/assets/generated/hero-study.dim_1600x900.png" 
                alt="Students studying together" 
                className="relative rounded-2xl shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose EngiNotes?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything you need to succeed in your engineering journey, all in one place.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Vast Library</CardTitle>
                <CardDescription>
                  Access notes across all branches and semesters, from CSE to Mechanical Engineering.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-chart-1/50 transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-chart-1/10 flex items-center justify-center mb-4">
                  <Upload className="h-6 w-6 text-chart-1" />
                </div>
                <CardTitle>Share & Earn</CardTitle>
                <CardDescription>
                  Upload your notes and help fellow students. Set premium pricing for quality content.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-chart-2/50 transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-chart-2/10 flex items-center justify-center mb-4">
                  <Star className="h-6 w-6 text-chart-2" />
                </div>
                <CardTitle>Quality Rated</CardTitle>
                <CardDescription>
                  Community ratings and reviews ensure you get the best study materials.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-chart-3/50 transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-chart-3/10 flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-chart-3" />
                </div>
                <CardTitle>Moderated Content</CardTitle>
                <CardDescription>
                  All uploads are reviewed by admins to maintain quality and accuracy.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-chart-4/50 transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-chart-4/10 flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-chart-4" />
                </div>
                <CardTitle>Instant Access</CardTitle>
                <CardDescription>
                  Download PDFs instantly and access them anytime, anywhere, even offline.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-chart-5/50 transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-chart-5/10 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-chart-5" />
                </div>
                <CardTitle>Student Community</CardTitle>
                <CardDescription>
                  Join thousands of engineering students helping each other succeed.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container">
          <Card className="bg-gradient-to-br from-primary/10 via-chart-1/10 to-chart-2/10 border-2">
            <CardContent className="py-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join EngiNotes today and access thousands of engineering notes. 
                {!isAuthenticated && ' Sign in to start uploading and downloading.'}
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Button 
                  size="lg"
                  onClick={() => navigate({ to: '/notes' })}
                  className="gap-2"
                >
                  <BookOpen className="h-5 w-5" />
                  Explore Notes
                </Button>
                {!isAuthenticated && (
                  <Button 
                    size="lg"
                    variant="outline"
                    onClick={() => navigate({ to: '/login' })}
                  >
                    Sign In Now
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
