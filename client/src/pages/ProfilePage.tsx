import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import Breadcrumb from '@/components/Breadcrumb';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User, Mail, Phone, Briefcase, Settings, Shield, ChevronRight, Users, LogOut, X, Lock, Check } from 'lucide-react';

// TODO: Remove mock data
const assignedClasses = [
  { id: 1, name: 'Giải Tích 1', schedule: 'Mon/Wed/Fri - 9:00 AM', students: 36 },
  { id: 2, name: 'Giải Tích 2', schedule: 'Mon/Wed/Fri - 2:00 PM', students: 19 },
  { id: 3, name: 'Toán 2', schedule: 'Mon/Wed/Fri - 2:00 PM', students: 19 },
  { id: 4, name: 'Hệ cơ sở dữ liệu', schedule: 'Mon/Wed/Fri - 2:00 PM', students: 19 },
  { id: 5, name: 'Giải Tích 3', schedule: 'Mon/Wed/Fri - 5:00 AM', students: 29 },
];

export default function ProfilePage() {
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [fullName, setFullName] = useState('John Doe');
  const [email, setEmail] = useState('john.doe@example.com');
  const [phoneNumber, setPhoneNumber] = useState('');
  
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const passwordRequirements = [
    { label: '8+ Characters', met: newPassword.length >= 8 },
    { label: '1 Number', met: /\d/.test(newPassword) },
    { label: '1 uppercase letter', met: /[A-Z]/.test(newPassword) },
  ];

  const passwordStrength = passwordRequirements.filter(r => r.met).length / passwordRequirements.length;

  return (
    <DashboardLayout>
      <div className="p-8">
        <div className="flex items-center justify-between mb-6">
          <Breadcrumb items={[{ label: 'Home', href: '/dashboard' }, { label: 'Profiles' }]} />
          <Button variant="outline" className="gap-2" data-testid="button-sign-out">
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        </div>

        <h1 className="text-4xl font-bold mb-2">Profile</h1>
        <p className="text-sm text-muted-foreground mb-8">Manage Your Account Information</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Your Info */}
            <Card>
              <CardHeader>
                <CardTitle>Your Info</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between p-4 bg-accent/30 rounded-lg mb-6">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src="" />
                      <AvatarFallback className="bg-primary text-primary-foreground">C</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold">Carti</div>
                      <div className="text-sm text-muted-foreground">Teacher</div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowEditModal(true)}
                    data-testid="button-edit-profile"
                  >
                    <Settings className="w-5 h-5" />
                  </Button>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold">Basic Info</h3>
                  
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-background border border-border rounded-lg">
                      <User className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">Carti</span>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-background border border-border rounded-lg">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">alexz2aaca@edu.vn</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex items-center gap-3 p-3 bg-background border border-border rounded-lg">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">+89 0913314</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-background border border-border rounded-lg">
                        <Briefcase className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">Teacher</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Account */}
            <Card>
              <CardHeader>
                <CardTitle>Account</CardTitle>
              </CardHeader>
              <CardContent>
                <button
                  onClick={() => setShowPasswordModal(true)}
                  className="w-full flex items-center justify-between p-4 bg-[#C3F4D9]/30 border border-[#C3F4D9] rounded-lg hover-elevate active-elevate-2"
                  data-testid="button-manage-security"
                >
                  <div className="flex items-center gap-3">
                    <Shield className="w-5 h-5 text-green-700" />
                    <span className="font-medium text-green-900">Manage Security</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-green-700" />
                </button>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <Card>
            <CardHeader>
              <CardTitle>Classess & School</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">School :</div>
                  <div className="font-medium">@school Name</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Teaching :</div>
                  <div className="font-medium">Since : 2018</div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-4">Assigned Class</h3>
                <div className="space-y-2">
                  {assignedClasses.map((classItem) => (
                    <div
                      key={classItem.id}
                      className="flex items-center justify-between p-3 bg-background border border-border rounded-lg hover-elevate"
                    >
                      <div>
                        <div className="font-medium">{classItem.name}</div>
                        <div className="text-xs text-muted-foreground">{classItem.schedule}</div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Users className="w-4 h-4" />
                        <span>{classItem.students} Students</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Edit Profile Modal */}
      <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
        <DialogContent className="sm:max-w-md">
          <button
            onClick={() => setShowEditModal(false)}
            className="absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100"
            data-testid="button-close-edit"
          >
            <X className="h-4 w-4" />
          </button>

          <DialogHeader>
            <DialogTitle className="text-2xl">Edit Profile</DialogTitle>
            <p className="text-sm text-muted-foreground">Update your profile information and preferences.</p>
          </DialogHeader>

          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setShowEditModal(false); }}>
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 bg-muted rounded-lg flex items-center justify-center mb-3">
                <span className="text-4xl text-muted-foreground font-light">Avatar</span>
              </div>
              <button type="button" className="text-sm text-primary hover:underline" data-testid="button-upload-avatar">
                Click to upload new avatar
              </button>
            </div>

            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                id="fullName"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                data-testid="input-full-name"
                className="h-12"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="emailAddress">Email Address</Label>
              <Input
                id="emailAddress"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                data-testid="input-email-address"
                className="h-12"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="number">Number</Label>
              <Input
                id="number"
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                data-testid="input-number"
                className="h-12"
              />
            </div>

            <div className="text-xs text-muted-foreground">42 / 500 characters</div>

            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => setShowEditModal(false)}
                data-testid="button-cancel-edit"
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1" data-testid="button-save-changes">
                Save Changes
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Update Password Modal */}
      <Dialog open={showPasswordModal} onOpenChange={setShowPasswordModal}>
        <DialogContent className="sm:max-w-2xl">
          <button
            onClick={() => setShowPasswordModal(false)}
            className="absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100"
            data-testid="button-close-password"
          >
            <X className="h-4 w-4" />
          </button>

          <DialogHeader>
            <DialogTitle className="text-2xl">Update Password</DialogTitle>
            <p className="text-sm text-muted-foreground">Enter your current password and change a new one</p>
          </DialogHeader>

          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setShowPasswordModal(false); }}>
            <div className="space-y-2">
              <Label htmlFor="currentPassword">Current Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="currentPassword"
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="h-12 pl-10"
                  data-testid="input-current-password"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="newPassword">New Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="newPassword"
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="h-12 pl-10"
                    data-testid="input-new-password"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm New Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="confirmPassword"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="h-12 pl-10"
                    data-testid="input-confirm-new-password"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
              <Shield className="w-5 h-5" />
              <span className="text-sm">Make it at least 8 characters and unique</span>
            </div>

            <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
              <div
                className="h-full bg-green-500 transition-all duration-300"
                style={{ width: `${passwordStrength * 100}%` }}
              />
            </div>

            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-semibold mb-3">Requirements</h3>
              <div className="space-y-2">
                {passwordRequirements.map((req, index) => (
                  <div key={index} className="flex items-center gap-2">
                    {req.met ? (
                      <Check className="w-5 h-5 text-green-600" />
                    ) : (
                      <X className="w-5 h-5 text-muted-foreground" />
                    )}
                    <span className={req.met ? 'text-foreground' : 'text-muted-foreground'}>
                      {req.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <Button
              type="submit"
              className="w-full gap-2 bg-[#C3F4D9] text-green-900 hover:bg-[#C3F4D9]/90"
              data-testid="button-update-password"
              disabled={passwordStrength < 1 || newPassword !== confirmPassword}
            >
              <Check className="w-4 h-4" />
              Update Password
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
