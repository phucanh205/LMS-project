import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import Breadcrumb from '@/components/Breadcrumb';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, MapPin, Clock, Users, CheckCircle, XCircle, AlertTriangle, Search, QrCode, Save, X as CloseIcon } from 'lucide-react';
import QRScanModal from '@/components/QRScanModal';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

// TODO: Remove mock data
const mockClasses = [
  { id: 1, name: 'Giải Tích 1', period: 'Period 2', room: 'Room B306', students: 28, color: 'bg-[#00D9D9] text-foreground' },
  { id: 2, name: 'Toán 1', period: 'Period 3', room: 'Room B307', students: 19, color: 'bg-[#00D9D9] text-foreground' },
  { id: 3, name: 'Tiếng Anh 2', period: 'Period 1', room: 'Room B309', students: 20, color: 'bg-[#00D9D9] text-foreground' },
  { id: 4, name: 'Hệ Cơ sở', period: 'Period 2', room: 'Room B206', students: 22, color: 'bg-[#00D9D9] text-foreground' },
];

interface Student {
  id: number;
  name: string;
  present: boolean;
  note: string;
  atRisk?: boolean;
}

const mockStudents: Student[] = Array.from({ length: 28 }, (_, i) => ({
  id: i + 1,
  name: '@name',
  present: true,
  note: '',
  atRisk: i === 4 // 5th student is at risk
}));

export default function AttendancePage() {
  const [selectedDate, setSelectedDate] = useState('Oct 20, 2025');
  const [selectedClass, setSelectedClass] = useState<number | null>(null);
  const [showQRModal, setShowQRModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [students, setStudents] = useState<Student[]>(mockStudents);

  const selectedClassData = mockClasses.find(c => c.id === selectedClass);
  
  const presentCount = students.filter(s => s.present).length;
  const absentCount = students.filter(s => !s.present).length;
  const atRiskCount = students.filter(s => s.atRisk).length;

  const toggleAttendance = (studentId: number) => {
    setStudents(prev =>
      prev.map(s => s.id === studentId ? { ...s, present: !s.present } : s)
    );
  };

  const handleSaveAttendance = () => {
    console.log('Saving attendance:', students);
  };

  return (
    <DashboardLayout>
      <div className="p-8">
        <div className="flex items-center justify-between mb-6">
          <Breadcrumb items={[{ label: 'Home', href: '/dashboard' }, { label: 'Attendance' }]} />
          {selectedClass && (
            <button
              onClick={() => setSelectedClass(null)}
              className="p-2 hover:bg-accent rounded-lg transition-colors"
              data-testid="button-close-attendance"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
          )}
        </div>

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

          {/* Right Panel - Attendance Detail or Empty State */}
          <Card>
            <CardContent className="p-6">
              {!selectedClass ? (
                <>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold">No Class Selected</h2>
                    <p className="text-sm text-muted-foreground">Choose a class on the left</p>
                  </div>

                  <div className="flex flex-col items-center justify-center py-16">
                    <div className="w-24 h-24 bg-muted rounded-2xl flex items-center justify-center mb-4">
                      <Users className="w-12 h-12 text-muted-foreground" />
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
                </>
              ) : (
                <>
                  {/* Selected Class - Attendance List */}
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold">{selectedClassData?.name}</h2>
                    <Button 
                      className="gap-2 bg-[#00D9D9] text-foreground hover:bg-[#00D9D9]/90"
                      onClick={() => setShowQRModal(true)}
                      data-testid="button-scan-qr"
                    >
                      <QrCode className="w-4 h-4" />
                      Scan QR
                    </Button>
                  </div>

                  {/* Search */}
                  <div className="relative mb-4">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search Student"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9"
                      data-testid="input-search-student"
                    />
                  </div>

                  {/* Attendance Table */}
                  <div className="border border-border rounded-lg overflow-hidden mb-4">
                    <div className="bg-[#D6F4FF] grid grid-cols-[2fr,1fr,1fr,1.5fr] gap-4 px-4 py-3 font-semibold text-sm">
                      <div>Student</div>
                      <div>Present</div>
                      <div>Absent</div>
                      <div>Note</div>
                    </div>
                    <div className="max-h-[400px] overflow-y-auto">
                      {students.slice(0, 7).map((student, index) => (
                        <div
                          key={student.id}
                          className={`grid grid-cols-[2fr,1fr,1fr,1.5fr] gap-4 px-4 py-3 items-center text-sm ${
                            index % 2 === 0 ? 'bg-background' : 'bg-card'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <Avatar className="w-6 h-6">
                              <AvatarFallback className="bg-muted text-xs">
                                {student.name.charAt(1).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <span>{student.name}</span>
                          </div>
                          <div>
                            <Button
                              size="sm"
                              variant={student.present ? "default" : "outline"}
                              className="h-7 px-3 text-xs"
                              onClick={() => toggleAttendance(student.id)}
                              data-testid={`button-present-${student.id}`}
                            >
                              {student.present ? '✓' : ''} Present
                            </Button>
                          </div>
                          <div>
                            <Button
                              size="sm"
                              variant={!student.present ? "destructive" : "ghost"}
                              className="h-7 px-3 text-xs"
                              onClick={() => toggleAttendance(student.id)}
                              data-testid={`button-absent-${student.id}`}
                            >
                              ✕ Absent
                            </Button>
                          </div>
                          <div>
                            {student.atRisk ? (
                              <div className="bg-destructive text-destructive-foreground px-2 py-1 rounded text-xs font-medium inline-block">
                                At Risk - Absences
                              </div>
                            ) : (
                              <button className="text-muted-foreground hover:text-foreground text-xs" data-testid={`button-add-note-${student.id}`}>
                                Add a note...
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pagination */}
                  <div className="flex items-center justify-center gap-4 mb-6">
                    <button className="text-muted-foreground hover:text-foreground text-sm">&lt;</button>
                    <span className="text-sm">Page 1 of 2</span>
                    <button className="text-muted-foreground hover:text-foreground text-sm">&gt;</button>
                  </div>

                  {/* Stats & Save */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          <span>Total : {students.length}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <XCircle className="w-4 h-4" />
                          <span>Absent : {absentCount}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span>Present : {presentCount}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 text-yellow-600" />
                          <span>At Risk : {atRiskCount}</span>
                        </div>
                      </div>
                      <Button 
                        className="gap-2 bg-[#C3F4D9] text-green-900 hover:bg-[#C3F4D9]/90"
                        onClick={handleSaveAttendance}
                        data-testid="button-save-attendance"
                      >
                        <Save className="w-4 h-4" />
                        Save Attendance
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <QRScanModal
        open={showQRModal}
        onOpenChange={setShowQRModal}
        className={selectedClassData?.name}
        studentsPresent={presentCount}
        totalStudents={students.length}
      />
    </DashboardLayout>
  );
}
