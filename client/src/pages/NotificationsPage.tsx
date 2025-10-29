import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import Breadcrumb from '@/components/Breadcrumb';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { AlertTriangle, Calendar, Filter, RotateCcw, X, FileImage } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

// TODO: Remove mock data
const mockNotifications = [
  { id: 1, studentName: '@name', class: 'Giải Tích 1', date: 'Oct 16', report: 'Attendance Errors', type: 'error' },
  { id: 2, studentName: '@name', class: 'Giải Tích 2', date: 'Oct 19', report: 'QR Proof', type: 'proof' },
  { id: 3, studentName: '@name', class: 'Giải Tích 1', date: 'Oct 16', report: 'Attendance Errors', type: 'error' },
  { id: 4, studentName: '@name', class: 'Giải Tích 2', date: 'Oct 19', report: 'QR Proof', type: 'proof' },
  { id: 5, studentName: '@name', class: 'Giải Tích 3', date: 'Oct 31', report: 'Note', type: 'note' },
  { id: 6, studentName: '@name', class: 'Giải Tích 2', date: 'Oct 19', report: 'QR Proof', type: 'proof' },
  { id: 7, studentName: '@name', class: 'Giải Tích 3', date: 'Oct 31', report: 'Note', type: 'note' },
];

export default function NotificationsPage() {
  const [selectedReport, setSelectedReport] = useState<number | null>(null);
  const [teacherComment, setTeacherComment] = useState('');

  const handleConfirm = () => {
    console.log('Confirming report with comment:', teacherComment);
    setSelectedReport(null);
    setTeacherComment('');
  };

  const handleReject = () => {
    console.log('Rejecting report with comment:', teacherComment);
    setSelectedReport(null);
    setTeacherComment('');
  };

  return (
    <DashboardLayout>
      <div className="p-8">
        <Breadcrumb items={[{ label: 'Home', href: '/dashboard' }, { label: 'Notifications' }]} />

        <h1 className="text-4xl font-bold mb-2">Notifications</h1>
        <p className="text-sm text-muted-foreground mb-8">
          This section is for managing student attendances report issues
        </p>

        {/* Filters */}
        <div className="bg-card border border-card-border rounded-lg p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Class</label>
              <Select defaultValue="my-classes">
                <SelectTrigger data-testid="select-class-filter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="my-classes">My Classes</SelectItem>
                  <SelectItem value="giai-tich-1">Giải Tích 1</SelectItem>
                  <SelectItem value="giai-tich-2">Giải Tích 2</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Date</label>
              <div className="relative">
                <input
                  type="text"
                  defaultValue="Oct 21,2025"
                  className="w-full h-10 px-3 rounded-md border border-input bg-background"
                  data-testid="input-date-filter"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Status</label>
              <Select defaultValue="all">
                <SelectTrigger data-testid="select-status-filter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" className="gap-2" data-testid="button-apply-filters">
              <Filter className="w-4 h-4" />
              Apply
            </Button>
            <Button variant="outline" className="gap-2" data-testid="button-reset-filters">
              <RotateCcw className="w-4 h-4" />
              Reset
            </Button>
          </div>
        </div>

        {/* Notifications Table */}
        <div className="bg-card border border-card-border rounded-lg overflow-hidden">
          <div className="bg-[#D6F4FF] grid grid-cols-[2fr,1.5fr,1fr,1.5fr] gap-4 px-6 py-4 font-semibold">
            <div>Student name</div>
            <div>Class</div>
            <div>Date</div>
            <div>Reports</div>
          </div>

          {mockNotifications.map((notification, index) => (
            <button
              key={notification.id}
              onClick={() => setSelectedReport(notification.id)}
              className={`w-full grid grid-cols-[2fr,1.5fr,1fr,1.5fr] gap-4 px-6 py-4 items-center text-left hover-elevate active-elevate-2 transition-colors ${
                index % 2 === 0 ? 'bg-card' : 'bg-background'
              }`}
              data-testid={`notification-${notification.id}`}
            >
              <div className="flex items-center gap-3">
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="bg-muted text-xs">
                    {notification.studentName.charAt(1).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <span>{notification.studentName}</span>
              </div>
              <div className="text-muted-foreground">{notification.class}</div>
              <div className="text-muted-foreground">{notification.date}</div>
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-destructive" />
                <span className="text-destructive font-medium">{notification.report}</span>
              </div>
            </button>
          ))}
        </div>

        <div className="flex items-center justify-center gap-4 mt-6">
          <button className="text-muted-foreground hover:text-foreground">&lt;</button>
          <span className="text-sm">Page 1 of 2</span>
          <button className="text-muted-foreground hover:text-foreground">&gt;</button>
        </div>
      </div>

      {/* Report Details Modal */}
      <Dialog open={selectedReport !== null} onOpenChange={() => setSelectedReport(null)}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <button
            onClick={() => setSelectedReport(null)}
            className="absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100"
            data-testid="button-close-report"
          >
            <X className="h-4 w-4" />
          </button>

          <DialogHeader className="space-y-4">
            <div className="flex items-center justify-between">
              <DialogTitle className="text-2xl">Report Details</DialogTitle>
              <span className="text-sm text-muted-foreground">RPT-0921</span>
            </div>
          </DialogHeader>

          <div className="space-y-6">
            {/* Student Information */}
            <div>
              <h3 className="font-semibold mb-4">Student Information</h3>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src="" />
                    <AvatarFallback className="bg-primary text-primary-foreground text-lg">SJ</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-lg">Sarah Johnson</div>
                    <div className="text-sm text-muted-foreground">Class 10-A</div>
                    <div className="text-sm text-muted-foreground">ID: STU-2024-1157</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground mb-1">Date of Report</div>
                  <div className="font-semibold">October 16, 2025</div>
                </div>
              </div>

              <div className="flex gap-3 mt-4">
                <Badge variant="secondary" className="bg-orange-100 text-orange-800 border-orange-200">
                  Attendance Error
                </Badge>
                <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 border-yellow-200">
                  Pending
                </Badge>
              </div>
            </div>

            {/* Submitted Details */}
            <div>
              <h3 className="font-semibold mb-3">Submitted Details</h3>
              
              <div className="space-y-3">
                <div>
                  <label className="text-sm text-muted-foreground">Student's Explanation</label>
                  <div className="mt-2 p-4 bg-muted/30 rounded-lg text-sm">
                    I was present during the first period math class. I sat in row 2, seat 3, next to Emma Martinez. I remember we worked on quadratic equations and I submitted my homework at the end of class. There might have been a technical issue with the attendance system.
                  </div>
                </div>

                <div>
                  <label className="text-sm text-muted-foreground">Attached Proof</label>
                  <div className="mt-2 p-4 bg-primary/5 border border-primary/20 rounded-lg flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded flex items-center justify-center">
                        <FileImage className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-medium text-sm">classroom_photo.jpg</div>
                        <div className="text-xs text-muted-foreground">Uploaded 2 hours ago</div>
                      </div>
                    </div>
                    <Button variant="ghost" className="text-primary" data-testid="button-view-proof">
                      View
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Teacher Action */}
            <div>
              <h3 className="font-semibold mb-3">Teacher Action</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-sm text-muted-foreground">Optional Comment</label>
                  <Textarea
                    placeholder="Add your comment......"
                    value={teacherComment}
                    onChange={(e) => setTeacherComment(e.target.value)}
                    className="mt-2 min-h-24"
                    data-testid="textarea-teacher-comment"
                  />
                </div>

                <div className="flex gap-3">
                  <Button
                    className="flex-1 bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    onClick={handleConfirm}
                    data-testid="button-confirm-report"
                  >
                    Confirm
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={handleReject}
                    data-testid="button-reject-report"
                  >
                    <X className="w-4 h-4 mr-2" />
                    Reject with Comment
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
