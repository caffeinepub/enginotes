import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { useGetBankDetails, useSetBankDetails, useGetDisplaySettings, useSetDisplaySettings } from '../../hooks/useQueries';
import { Loader2, Save, CreditCard } from 'lucide-react';
import { toast } from 'sonner';
import type { BankDetails, DisplaySettings } from '../../backend';

export default function BankDetailsForm() {
  const { data: bankDetails, isLoading: loadingBank } = useGetBankDetails();
  const { data: displaySettings, isLoading: loadingSettings } = useGetDisplaySettings();
  const setBankMutation = useSetBankDetails();
  const setDisplayMutation = useSetDisplaySettings();

  const [accountHolderName, setAccountHolderName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [ifsc, setIfsc] = useState('');
  const [bankName, setBankName] = useState('');
  const [upiId, setUpiId] = useState('');
  const [showUpiId, setShowUpiId] = useState(false);
  const [showDisclaimer, setShowDisclaimer] = useState(true);

  useEffect(() => {
    if (bankDetails) {
      setAccountHolderName(bankDetails.accountHolderName);
      setAccountNumber(bankDetails.accountNumber);
      setIfsc(bankDetails.ifsc);
      setBankName(bankDetails.bankName);
      setUpiId(bankDetails.upiId || '');
    }
  }, [bankDetails]);

  useEffect(() => {
    if (displaySettings) {
      setShowUpiId(displaySettings.showUpiId);
      setShowDisclaimer(displaySettings.showDisclaimer);
    }
  }, [displaySettings]);

  const handleSaveBankDetails = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!accountHolderName.trim() || !accountNumber.trim() || !ifsc.trim() || !bankName.trim()) {
      toast.error('Please fill in all required bank details');
      return;
    }

    try {
      const details: BankDetails = {
        accountHolderName: accountHolderName.trim(),
        accountNumber: accountNumber.trim(),
        ifsc: ifsc.trim(),
        bankName: bankName.trim(),
        upiId: upiId.trim() || undefined,
      };

      await setBankMutation.mutateAsync(details);
      toast.success('Bank details saved successfully');
    } catch (error: any) {
      console.error('Save bank details error:', error);
      toast.error(error.message || 'Failed to save bank details');
    }
  };

  const handleSaveDisplaySettings = async () => {
    try {
      const settings: DisplaySettings = {
        showUpiId,
        showDisclaimer,
      };

      await setDisplayMutation.mutateAsync(settings);
      toast.success('Display settings updated successfully');
    } catch (error: any) {
      console.error('Save display settings error:', error);
      toast.error(error.message || 'Failed to save display settings');
    }
  };

  if (loadingBank || loadingSettings) {
    return (
      <Card>
        <CardContent className="py-12 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <CreditCard className="h-6 w-6 text-primary" />
            <div>
              <CardTitle>Bank Details</CardTitle>
              <CardDescription>
                Configure payment settlement details. This information is only visible to admins.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSaveBankDetails} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="accountHolderName">Account Holder Name *</Label>
                <Input
                  id="accountHolderName"
                  placeholder="John Doe"
                  value={accountHolderName}
                  onChange={(e) => setAccountHolderName(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="accountNumber">Account Number *</Label>
                <Input
                  id="accountNumber"
                  placeholder="1234567890"
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="ifsc">IFSC Code *</Label>
                <Input
                  id="ifsc"
                  placeholder="ABCD0123456"
                  value={ifsc}
                  onChange={(e) => setIfsc(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bankName">Bank Name *</Label>
                <Input
                  id="bankName"
                  placeholder="State Bank of India"
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="upiId">UPI ID (Optional)</Label>
                <Input
                  id="upiId"
                  placeholder="yourname@upi"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                />
              </div>
            </div>

            <Button 
              type="submit" 
              className="gap-2"
              disabled={setBankMutation.isPending}
            >
              {setBankMutation.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  Save Bank Details
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Payment Display Settings</CardTitle>
          <CardDescription>
            Control what payment information is shown to students
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="space-y-0.5">
              <Label htmlFor="showUpiId">Show UPI ID to Students</Label>
              <p className="text-sm text-muted-foreground">
                Display your UPI ID on purchase request screens
              </p>
            </div>
            <Switch
              id="showUpiId"
              checked={showUpiId}
              onCheckedChange={setShowUpiId}
            />
          </div>

          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="space-y-0.5">
              <Label htmlFor="showDisclaimer">Show Payment Disclaimer</Label>
              <p className="text-sm text-muted-foreground">
                Display payment instructions and guidelines
              </p>
            </div>
            <Switch
              id="showDisclaimer"
              checked={showDisclaimer}
              onCheckedChange={setShowDisclaimer}
            />
          </div>

          <Button 
            onClick={handleSaveDisplaySettings}
            className="gap-2"
            disabled={setDisplayMutation.isPending}
          >
            {setDisplayMutation.isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="h-4 w-4" />
                Save Display Settings
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
