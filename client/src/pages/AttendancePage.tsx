import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import Breadcrumb from '@/components/Breadcrumb';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, MapPin, Clock, FileText, Users, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';

// TODO: Remove mock data
const mockClasses = [
  { id: 1, name: 'Giải Tích 1', period: 'Period 2', room: 'Room B306', students: 28, color: 'bg-[#C3F4D9] text-green-900' },
  { id: 2, name: 'Toán 1', period: 'Period 3', room: 'Room B307', students: 19, color: 'bg-[#C3F4D9] text-green-900' },
  { id: 3, name: 'Tiếng Anh 2', period: 'Period 1', room: 'Room B309', students: 20, color: 'bg-[#00D9D9] text-foreground' },
  { id: 4, name: 'Hệ Cơ sở', period: 'Period 2', room: 'Room B206', students: 22, color: 'bg-[#00D9D9] text-foreground' },
];

export default function AttendancePage() {
  const [selectedDate, setSelectedDate] = useState('Oct 20, 2025');
  const [selectedClass, setSelectedClass] = useState<number | null>(null);

  return (
    <DashboardLayout>
      <div className="p-8">
        <Breadcrumb items={[{ label: 'Home', href: '/dashboard' }, { label: 'Attendance' }]} />

        <h1 className="text-4xl font-bold mb-2">Attendance Management</h1>
        <p className="text-sm text-muted-foreground mb-8">
          Filter Class by date, Select Class, and mark attendance manually or Scan QR
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Panel - Class Selection */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Classes</h2>
                <Button variant="outline" className="gap-2" data-testid="button-select-date">
                  <Calendar className="w-4 h-4" />
                  Date: {selectedDate}
                </Button>
              </div>

              <div className="space-y-3">
                <p className="text-sm font-medium text-muted-foreground mb-3">Filters by Date</p>
                {mockClasses.map((classItem) => (
                  <button
                    key={classItem.id}
                    onClick={() => setSelectedClass(classItem.id)}
                    className={`w-full p-4 rounded-lg border-2 transition-all hover-elevate ${
                      selectedClass === classItem.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border bg-card'
                    }`}
                    data-testid={`button-select-class-${classItem.id}`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-left">{classItem.name}</h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${classItem.color}`}>
                        {classItem.students}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-[#C3F4D9]" />
                        <span>{classItem.period}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span>{classItem.room}</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-center gap-4 mt-6">
                <button className="text-muted-foreground hover:text-foreground">
                  &lt;
                </button>
                <span className="text-sm">Page 1 of 2</span>
                <button className="text-muted-foreground hover:text-foreground">
                  &gt;
                </button>
              </div>
            </CardContent>
          </Card>

          {/* Right Panel - Attendance */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">No Class Selected</h2>
                <p className="text-sm text-muted-foreground">Choose a class on the left</p>
              </div>

              <div className="flex flex-col items-center justify-center py-16">
                <div className="w-24 h-24 bg-muted rounded-2xl flex items-center justify-center mb-4">
                  <FileText className="w-12 h-12 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Select A Class to begin</h3>
                <p className="text-sm text-muted-foreground mb-8 text-center">
                  Select a class from the left to start taking Attendance.
                </p>

                <div className="grid grid-cols-3 gap-4 w-full">
                  <Card className="text-center p-4">
                    <p className="text-xs text-muted-foreground mb-2">Total classes today</p>
                    <p className="text-3xl font-bold">4</p>
                  </Card>
                  <Card className="text-center p-4">
                    <p className="text-xs text-muted-foreground mb-2">Pending Attendance</p>
                    <p className="text-3xl font-bold">2</p>
                  </Card>
                  <Card className="text-center p-4">
                    <p className="text-xs text-muted-foreground mb-2">Student At risk</p>
                    <p className="text-3xl font-bold">3</p>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Stats */}
        <div className="mt-6 flex items-center justify-between p-4 bg-card border border-card-border rounded-lg">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm">Total : 0</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="text-sm">Present : 0</span>
            </div>
            <div className="flex items-center gap-2">
              <XCircle className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm">Absent : 0</span>
            </div>
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-yellow-600" />
              <span className="text-sm">At Risk : 0</span>
            </div>
          </div>
          <Button variant="outline" className="gap-2" data-testid="button-awaiting-class">
            <FileText className="w-4 h-4" />
            Awaiting Class Section
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
