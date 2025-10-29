import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, BookOpen, Users, Calendar, Settings, LogOut } from 'lucide-react';
import WelcomeBackModal from '@/components/WelcomeBackModal';

// TODO: Remove mock data - this is just for prototype
const mockClasses = [
  {
    id: 1,
    name: 'Advanced Mathematics',
    students: 28,
    schedule: 'Mon, Wed, Fri - 9:00 AM',
    color: 'bg-blue-500'
  },
  {
    id: 2,
    name: 'Introduction to Physics',
    students: 32,
    schedule: 'Tue, Thu - 10:30 AM',
    color: 'bg-green-500'
  },
  {
    id: 3,
    name: 'Computer Science 101',
    students: 25,
    schedule: 'Mon, Wed - 2:00 PM',
    color: 'bg-purple-500'
  },
  {
    id: 4,
    name: 'English Literature',
    students: 20,
    schedule: 'Tue, Thu - 1:00 PM',
    color: 'bg-orange-500'
  }
];

export default function DashboardPage() {
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold">Manage Classes</h1>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" data-testid="button-settings">
              <Settings className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" data-testid="button-logout">
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold">Your Classes</h2>
            <p className="text-muted-foreground mt-1">
              Manage and track all your classes in one place
            </p>
          </div>
          <Button className="gap-2" data-testid="button-create-class">
            <Plus className="w-4 h-4" />
            Create Class
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card className="hover-elevate">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Classes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{mockClasses.length}</div>
            </CardContent>
          </Card>

          <Card className="hover-elevate">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Students
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                {mockClasses.reduce((sum, cls) => sum + cls.students, 0)}
              </div>
            </CardContent>
          </Card>

          <Card className="hover-elevate">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Active Today
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">2</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockClasses.map((classItem) => (
            <Card key={classItem.id} className="hover-elevate active-elevate-2 cursor-pointer" data-testid={`card-class-${classItem.id}`}>
              <CardHeader className="space-y-4">
                <div className={`w-12 h-12 ${classItem.color} rounded-lg flex items-center justify-center`}>
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-xl">{classItem.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="w-4 h-4" />
                  <span>{classItem.students} students</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>{classItem.schedule}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Button
            variant="outline"
            onClick={() => setShowWelcomeModal(true)}
            data-testid="button-demo-modal"
          >
            Demo: Show Welcome Modal
          </Button>
        </div>
      </main>

      <WelcomeBackModal
        open={showWelcomeModal}
        onOpenChange={setShowWelcomeModal}
      />
    </div>
  );
}
