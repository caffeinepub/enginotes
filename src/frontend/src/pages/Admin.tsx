import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Shield, 
  FileCheck, 
  Users, 
  BarChart3, 
  CreditCard, 
  Settings 
} from 'lucide-react';
import BankDetailsForm from '../components/admin/BankDetailsForm';

export default function Admin() {
  return (
    <div className="container py-8">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Shield className="h-8 w-8 text-primary" />
          <h1 className="text-4xl font-bold">Admin Panel</h1>
        </div>
        <p className="text-muted-foreground">
          Manage notes, users, purchases, and platform settings
        </p>
      </div>

      <Tabs defaultValue="moderation" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="moderation" className="gap-2">
            <FileCheck className="h-4 w-4" />
            Moderation
          </TabsTrigger>
          <TabsTrigger value="purchases" className="gap-2">
            <CreditCard className="h-4 w-4" />
            Purchases
          </TabsTrigger>
          <TabsTrigger value="users" className="gap-2">
            <Users className="h-4 w-4" />
            Users
          </TabsTrigger>
          <TabsTrigger value="analytics" className="gap-2">
            <BarChart3 className="h-4 w-4" />
            Analytics
          </TabsTrigger>
          <TabsTrigger value="settings" className="gap-2">
            <Settings className="h-4 w-4" />
            Settings
          </TabsTrigger>
        </TabsList>

        <TabsContent value="moderation">
          <Card>
            <CardHeader>
              <CardTitle>Pending Notes</CardTitle>
              <CardDescription>
                Review and approve user-submitted notes before they go live
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Alert>
                <FileCheck className="h-4 w-4" />
                <AlertDescription>
                  Moderation queue requires backend query methods (getPendingNotes) to fetch and display pending notes.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="purchases">
          <Card>
            <CardHeader>
              <CardTitle>Purchase Requests</CardTitle>
              <CardDescription>
                Review and approve premium note purchase requests
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Alert>
                <CreditCard className="h-4 w-4" />
                <AlertDescription>
                  Purchase management requires backend query methods (getAllPurchaseRequests) to fetch and display purchase requests.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users">
          <Card>
            <CardHeader>
              <CardTitle>User Management</CardTitle>
              <CardDescription>
                View and manage registered users
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Alert>
                <Users className="h-4 w-4" />
                <AlertDescription>
                  User list requires backend query methods (getAllUsers) to fetch and display user profiles.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics">
          <Card>
            <CardHeader>
              <CardTitle>Platform Analytics</CardTitle>
              <CardDescription>
                View key metrics and insights about platform usage
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Alert>
                <BarChart3 className="h-4 w-4" />
                <AlertDescription>
                  Analytics dashboard requires backend query methods (getAnalytics) to fetch platform statistics.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings">
          <div className="space-y-6">
            <BankDetailsForm />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
