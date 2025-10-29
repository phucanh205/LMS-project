import { useState } from 'react';
import { Link } from 'wouter';
import DashboardLayout from '@/components/DashboardLayout';
import Breadcrumb from '@/components/Breadcrumb';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Plus } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

// TODO: Remove mock data
const mockClasses = [
  { id: 1, name: 'Giải Tích 1', time: 'Mon, Sep 29th 9:00 AM', location: 'Edit' },
  { id: 2, name: 'Toán 1', time: 'Mon, Oct 2nd 9:00 AM', location: 'Edit' },
  { id: 3, name: 'Toán 1', time: 'Mon, Oct 2nd 9:00 AM', location: 'Edit' },
  { id: 4, name: 'Hệ Cơ sở', time: 'Tues, Oct 8th 9:00 AM', location: 'Edit' },
  { id: 5, name: 'Toán 2', time: 'Mon, Oct 10th 9:00 AM', location: 'Edit' },
  { id: 6, name: 'Toán 4', time: 'Mon, Oct 11th 12:00 AM', location: 'Edit' },
  { id: 7, name: 'Toán 5', time: 'Mon, Oct 12th 2:00 PM', location: 'Edit' },
];

export default function ClassesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedClass, setSelectedClass] = useState<typeof mockClasses[0] | null>(null);

  const handleEditLocation = (classItem: typeof mockClasses[0]) => {
    setSelectedClass(classItem);
    setShowLocationModal(true);
  };

  const handleDelete = (classItem: typeof mockClasses[0]) => {
    setSelectedClass(classItem);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    console.log('Deleting class:', selectedClass);
    setShowDeleteModal(false);
  };

  return (
    <DashboardLayout>
      <div className="p-8">
        <Breadcrumb items={[{ label: 'Home', href: '/dashboard' }, { label: 'Classes' }]} />

        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold">Classes</h1>
          <div className="flex items-center gap-4">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Find classes"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
                data-testid="input-search-classes"
              />
            </div>
            <Link href="/classes/create">
              <Button className="gap-2 bg-[#00D9D9] text-foreground hover:bg-[#00D9D9]/90" data-testid="button-create-class">
                <Plus className="w-4 h-4" />
                Create Class
              </Button>
            </Link>
          </div>
        </div>

        <div className="bg-card rounded-lg border border-card-border overflow-hidden">
          <table className="w-full">
            <thead className="bg-[#D6F4FF]">
              <tr>
                <th className="text-left px-6 py-4 font-semibold text-foreground">Class name</th>
                <th className="text-left px-6 py-4 font-semibold text-foreground">Time</th>
                <th className="text-left px-6 py-4 font-semibold text-foreground">Location</th>
                <th className="text-left px-6 py-4 font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockClasses.map((classItem, index) => (
                <tr key={classItem.id} className={index % 2 === 0 ? 'bg-card' : 'bg-background'}>
                  <td className="px-6 py-4">{classItem.name}</td>
                  <td className="px-6 py-4 text-muted-foreground">{classItem.time}</td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => handleEditLocation(classItem)}
                      className="text-primary hover:underline"
                      data-testid={`button-edit-location-${classItem.id}`}
                    >
                      {classItem.location}
                    </button>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Link href={`/classes/${classItem.id}/students`}>
                        <Button variant="ghost" size="sm" data-testid={`button-manage-students-${classItem.id}`}>
                          Manage Students
                        </Button>
                      </Link>
                      <Link href={`/classes/${classItem.id}/files`}>
                        <Button variant="ghost" size="sm" data-testid={`button-files-${classItem.id}`}>
                          Files
                        </Button>
                      </Link>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(classItem)}
                        data-testid={`button-delete-${classItem.id}`}
                      >
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-center gap-4 mt-6">
          <button className="text-muted-foreground hover:text-foreground" data-testid="button-prev-page">
            &lt;
          </button>
          <span className="text-sm">Page 1 of 2</span>
          <button className="text-muted-foreground hover:text-foreground" data-testid="button-next-page">
            &gt;
          </button>
        </div>
      </div>

      {/* Location Change Modal */}
      <Dialog open={showLocationModal} onOpenChange={setShowLocationModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl">Change Study Room Location</DialogTitle>
          </DialogHeader>
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setShowLocationModal(false); }}>
            <div className="space-y-2">
              <Label htmlFor="building">Building</Label>
              <Select>
                <SelectTrigger data-testid="select-building">
                  <SelectValue placeholder="Select Building" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="a">Building A</SelectItem>
                  <SelectItem value="b">Building B</SelectItem>
                  <SelectItem value="c">Building C</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="room">Room Number</Label>
              <Input
                id="room"
                placeholder="e.g., 201, A-105, Lab-3"
                data-testid="input-room-number"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="floor">Floor</Label>
              <Select>
                <SelectTrigger data-testid="select-floor">
                  <SelectValue placeholder="Select Floor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Floor 1</SelectItem>
                  <SelectItem value="2">Floor 2</SelectItem>
                  <SelectItem value="3">Floor 3</SelectItem>
                  <SelectItem value="4">Floor 4</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="reason">Reason for Change</Label>
              <Textarea
                id="reason"
                placeholder="Please provide a brief reason for changing the room location..."
                className="min-h-24"
                data-testid="textarea-reason"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => setShowLocationModal(false)}
                data-testid="button-cancel-location"
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1" data-testid="button-submit-location">
                Submit Request
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Modal */}
      <Dialog open={showDeleteModal} onOpenChange={setShowDeleteModal}>
        <DialogContent className="sm:max-w-sm text-center">
          <div className="mx-auto w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mb-4">
            <div className="w-12 h-12 bg-destructive/20 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-destructive" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </div>
          </div>
          <DialogHeader>
            <DialogTitle className="text-xl">Xác nhận xóa</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground mb-2">
            Bạn chắc chắn muốn xóa lớp học này không?
          </p>
          <p className="text-xs text-muted-foreground mb-6">
            Hành động này không thể hoàn tác.
          </p>
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => setShowDeleteModal(false)}
              data-testid="button-cancel-delete"
            >
              Hủy
            </Button>
            <Button
              className="flex-1 bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={confirmDelete}
              data-testid="button-confirm-delete"
            >
              Xóa
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
