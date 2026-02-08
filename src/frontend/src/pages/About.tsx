import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, Users, Shield, Zap } from 'lucide-react';

export default function About() {
  return (
    <div className="container max-w-4xl py-12">
      <div className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          About EngiNotes
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          A student-driven platform built to make engineering education more accessible and collaborative.
        </p>
      </div>

      <div className="space-y-8">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Our Mission</CardTitle>
            </div>
            <CardDescription className="text-base">
              EngiNotes was created to bridge the gap between students who need quality study materials 
              and those who want to share their knowledge. We believe that education should be accessible, 
              collaborative, and community-driven.
            </CardDescription>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-12 w-12 rounded-lg bg-chart-1/10 flex items-center justify-center">
                <Users className="h-6 w-6 text-chart-1" />
              </div>
              <CardTitle>How It Works</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <h3 className="font-semibold">For Students</h3>
              <p className="text-muted-foreground">
                Browse thousands of engineering notes across all branches and semesters. Download free notes 
                instantly or request access to premium content. Rate and review notes to help others find 
                the best study materials.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">For Contributors</h3>
              <p className="text-muted-foreground">
                Share your notes with the community and help fellow students succeed. Upload your study materials, 
                set them as free or premium, and track their impact through downloads and ratings.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-12 w-12 rounded-lg bg-chart-2/10 flex items-center justify-center">
                <Shield className="h-6 w-6 text-chart-2" />
              </div>
              <CardTitle>Quality & Moderation</CardTitle>
            </div>
            <CardDescription className="text-base">
              All uploaded notes go through an admin review process before being published. This ensures 
              that only accurate, helpful, and appropriate content reaches our community. We take quality 
              seriously to maintain trust and value for all users.
            </CardDescription>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-12 w-12 rounded-lg bg-chart-3/10 flex items-center justify-center">
                <Zap className="h-6 w-6 text-chart-3" />
              </div>
              <CardTitle>Premium Content</CardTitle>
            </div>
            <CardDescription className="text-base">
              Some notes are marked as premium by their creators. To access premium content, submit a 
              purchase request with your payment reference. Our admin team reviews and approves requests, 
              unlocking the content for you immediately after approval.
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="bg-gradient-to-br from-primary/10 to-chart-1/10 border-2">
          <CardContent className="py-8 text-center">
            <h2 className="text-2xl font-bold mb-2">Join Our Community</h2>
            <p className="text-muted-foreground mb-6">
              Be part of a growing network of engineering students helping each other succeed.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
