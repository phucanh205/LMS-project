import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import Breadcrumb from '@/components/Breadcrumb';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Save } from 'lucide-react';

export default function CreateClassPage() {
  const [className, setClassName] = useState('');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('');
  const [note, setNote] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Creating class:', { className, time, location, note });
  };

  return (
    <DashboardLayout>
      <div className="p-8">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/dashboard' },
            { label: 'Classes', href: '/classes' },
            { label: 'Edit' }
          ]}
        />

        <h1 className="text-4xl font-bold mb-8">Create Classes</h1>

        <Card>
          <CardHeader>
            <CardTitle>Class Details</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="className">Class Name</Label>
                <Input
                  id="className"
                  placeholder="Enter Class Name"
                  value={className}
                  onChange={(e) => setClassName(e.target.value)}
                  data-testid="input-class-name"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="time">Time</Label>
                  <Input
                    id="time"
                    placeholder="e.g, Mon, Sep 29th 9:00 AM"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    data-testid="input-time"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    placeholder="e.g. Room B205"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    data-testid="input-location"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="note">Note (Optional)</Label>
                <Textarea
                  id="note"
                  placeholder="Additional deitails..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="min-h-24"
                  data-testid="textarea-note"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => window.history.back()}
                  data-testid="button-cancel"
                >
                  Cancel
                </Button>
                <Button type="submit" className="gap-2" data-testid="button-save-class">
                  <Save className="w-4 h-4" />
                  Save Class
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
