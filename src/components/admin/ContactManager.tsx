import { useState, useEffect } from 'react';
import { useAuth } from '@clerk/clerk-react';
import { apiRequest, type ContactInfo } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';
const ContactManager = () => {
  const { getToken } = useAuth();
  const [contactInfo, setContactInfo] = useState<ContactInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    location: ''
  });

  useEffect(() => {
    fetchContactInfo();
  }, []);

  const fetchContactInfo = async () => {
    try {
      const data = await apiRequest<ContactInfo | null>('/api/contact');
      if (data) {
        setContactInfo(data);
        setFormData({
          email: data.email,
          phone: data.phone || '',
          location: data.location || '',
        });
      }
    } catch {
      toast.error('Error fetching contact info');
    }
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const token = await getToken();
      await apiRequest<ContactInfo>('/api/contact', {
        method: 'PUT',
        token,
        body: JSON.stringify({
          id: contactInfo?.id,
          ...formData,
        }),
      });
      toast.success(contactInfo ? 'Contact info updated successfully' : 'Contact info created successfully');
      fetchContactInfo();
    } catch {
      toast.error(contactInfo ? 'Error updating contact info' : 'Error creating contact info');
    }
    setSaving(false);
  };

  if (loading) {
    return <div className="flex justify-center"><Loader2 className="w-6 h-6 animate-spin" /></div>;
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Contact Information</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                placeholder="your.email@example.com"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+1 (555) 123-4567"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="City, Country"
              />
            </div>

            <Button type="submit" disabled={saving}>
              {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {contactInfo ? 'Update' : 'Create'} Contact Info
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default ContactManager;
