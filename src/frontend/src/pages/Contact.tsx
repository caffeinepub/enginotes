import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, MessageSquare, HelpCircle, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Contact() {
  return (
    <div className="container max-w-4xl py-12">
      <div className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Get in Touch
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Have questions, feedback, or need help? We're here to assist you.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Mail className="h-6 w-6 text-primary" />
            </div>
            <CardTitle>Email Support</CardTitle>
            <CardDescription>
              Send us an email and we'll get back to you within 24-48 hours.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full" asChild>
              <a href="mailto:archanamusr@gmail.com">
                archanamusr@gmail.com
              </a>
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="h-12 w-12 rounded-lg bg-chart-1/10 flex items-center justify-center mb-4">
              <MessageSquare className="h-6 w-6 text-chart-1" />
            </div>
            <CardTitle>Feedback</CardTitle>
            <CardDescription>
              Share your thoughts and help us improve the platform.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full" asChild>
              <a href="mailto:archanamusr@gmail.com">
                archanamusr@gmail.com
              </a>
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="h-12 w-12 rounded-lg bg-chart-2/10 flex items-center justify-center mb-4">
              <Phone className="h-6 w-6 text-chart-2" />
            </div>
            <CardTitle>Phone Support</CardTitle>
            <CardDescription>
              Call us for immediate assistance during business hours.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full" asChild>
              <a href="tel:9944211620">
                9944211620
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
            <HelpCircle className="h-6 w-6 text-primary" />
            <CardTitle>Frequently Asked Questions</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <h3 className="font-semibold">How do I upload notes?</h3>
            <p className="text-muted-foreground">
              Sign in to your account, navigate to the Upload page, fill in the note details, 
              and upload your PDF. Your note will be reviewed by our admin team before being published.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold">How do premium notes work?</h3>
            <p className="text-muted-foreground">
              Premium notes require a purchase request. Submit your payment reference, and our admin 
              team will review and approve your request, unlocking the content for you.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold">How long does moderation take?</h3>
            <p className="text-muted-foreground">
              Most notes are reviewed within 24-48 hours. You can check the status of your uploads 
              in your profile under "My Uploads".
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold">Is my data secure?</h3>
            <p className="text-muted-foreground">
              Yes! We use Internet Identity for secure authentication, and all data is stored 
              on the Internet Computer blockchain with enterprise-grade security.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold">Can I delete my uploaded notes?</h3>
            <p className="text-muted-foreground">
              Contact our admin team via email to request note deletion. We'll process your 
              request and remove the content from the platform.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
