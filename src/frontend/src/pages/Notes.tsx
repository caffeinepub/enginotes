import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, Filter, BookOpen, Download, Heart, Star } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function Notes() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Browse Notes</h1>
        <p className="text-muted-foreground">
          Discover engineering notes across all branches and subjects
        </p>
      </div>

      {/* Search and Filters */}
      <Card className="mb-8">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search notes by title, subject, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Backend Integration Notice */}
      <Alert className="mb-8">
        <BookOpen className="h-4 w-4" />
        <AlertDescription>
          The notes browsing feature requires additional backend query methods to fetch and display notes. 
          Once the backend is updated with getAllNotes() and related queries, notes will appear here.
        </AlertDescription>
      </Alert>

      {/* Sample Note Cards (placeholder) */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between mb-2">
                <Badge variant="outline">Free</Badge>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Star className="h-4 w-4 fill-chart-2 text-chart-2" />
                  <span>4.5</span>
                </div>
              </div>
              <CardTitle className="line-clamp-2">Sample Note Title {i}</CardTitle>
              <CardDescription className="line-clamp-2">
                This is a placeholder for note descriptions. Real notes will appear once backend queries are implemented.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <Heart className="h-4 w-4" />
                    {Math.floor(Math.random() * 100)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Download className="h-4 w-4" />
                    {Math.floor(Math.random() * 500)}
                  </span>
                </div>
              </div>
              <Button className="w-full gap-2" variant="outline">
                <BookOpen className="h-4 w-4" />
                View Details
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
