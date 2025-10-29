import { useState } from 'react';
import { useRoute } from 'wouter';
import DashboardLayout from '@/components/DashboardLayout';
import Breadcrumb from '@/components/Breadcrumb';
import { Button } from '@/components/ui/button';
import { X, Users } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

// TODO: Remove mock data
const mockStudents = Array.from({ length: 9 }, (_, i) => ({
  id: i + 1,
  name: '@Studentname',
  studentId: 'ZZZ-001',
  email: '@student@edu.vn'
}));

export default function ManageStudentsPage() {
  const [, params] = useRoute('/classes/:id/students');
  const classId = params?.id || '1';

  const handleRemove = (studentId: number) => {
    console.log('Remove student:', studentId);
  };

  return (
    <DashboardLayout>
      <div className="p-8">
        <div className="flex items-center justify-between mb-6">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/dashboard' },
              { label: 'Classes', href: '/classes' },
              { label: 'Manage Students' }
            ]}
          />
          <button
            onClick={() => window.history.back()}
            className="p-2 hover:bg-accent rounded-lg transition-colors"
            data-testid="button-close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Users className="w-8 h-8" />
            <div>
              <h1 className="text-3xl font-bold">Manage Students</h1>
              <p className="text-sm text-muted-foreground">Giải Tích 1</p>
            </div>
          </div>
          <div className="px-4 py-2 bg-accent/30 border border-accent rounded-lg">
            <span className="text-sm font-medium">
              <Users className="w-4 h-4 inline mr-2" />
              36 Students
            </span>
          </div>
        </div>

        <div className="bg-card rounded-lg border border-card-border overflow-hidden">
          <table className="w-full">
            <thead className="bg-[#D6F4FF]">
              <tr>
                <th className="text-left px-6 py-4 font-semibold text-foreground">Name</th>
                <th className="text-left px-6 py-4 font-semibold text-foreground">Student ID</th>
                <th className="text-left px-6 py-4 font-semibold text-foreground">Email</th>
                <th className="text-left px-6 py-4 font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockStudents.map((student, index) => (
                <tr key={student.id} className={index % 2 === 0 ? 'bg-card' : 'bg-background'}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-muted text-xs">
                          {student.name.charAt(1).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <span>{student.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">{student.studentId}</td>
                  <td className="px-6 py-4 text-muted-foreground">{student.email}</td>
                  <td className="px-6 py-4">
                    <Button
                      size="sm"
                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                      onClick={() => handleRemove(student.id)}
                      data-testid={`button-remove-${student.id}`}
                    >
                      Remove
                    </Button>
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
    </DashboardLayout>
  );
}
