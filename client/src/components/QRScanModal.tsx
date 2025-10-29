import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { X, RefreshCw, Clock, MapPin, Grid3x3 } from 'lucide-react';

interface QRScanModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  className?: string;
  classTime?: string;
  classRoom?: string;
  studentsPresent?: number;
  totalStudents?: number;
}

export default function QRScanModal({
  open,
  onOpenChange,
  className = 'Giải Tích 1',
  classTime = '9:00 AM - 12:00 PM',
  classRoom = 'Room A-306',
  studentsPresent = 24,
  totalStudents = 28
}: QRScanModalProps) {
  const timeRemaining = '5 minutes';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <button
          onClick={() => onOpenChange(false)}
          className="absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100 transition-opacity"
          data-testid="button-close-qr-modal"
        >
          <X className="h-4 w-4" />
        </button>

        <DialogHeader className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Grid3x3 className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <DialogTitle className="text-xl">Attendance Check-in</DialogTitle>
              <p className="text-sm text-muted-foreground">Scan QR code to mark attendance</p>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Class Info */}
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">{className}</h3>
              <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded">
                Active Session
              </span>
            </div>
            <p className="text-sm text-muted-foreground">Introduction to Programming</p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{classTime}</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span>{classRoom}</span>
              </div>
            </div>
          </div>

          {/* QR Code */}
          <div className="bg-muted/30 rounded-lg p-8 flex flex-col items-center">
            <div className="w-48 h-48 bg-white rounded-lg p-4 mb-4 shadow-sm">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                {/* Simple QR code pattern */}
                <rect width="100" height="100" fill="white"/>
                <rect x="10" y="10" width="15" height="15" fill="black"/>
                <rect x="75" y="10" width="15" height="15" fill="black"/>
                <rect x="10" y="75" width="15" height="15" fill="black"/>
                <rect x="30" y="15" width="5" height="5" fill="black"/>
                <rect x="40" y="15" width="5" height="5" fill="black"/>
                <rect x="50" y="15" width="5" height="5" fill="black"/>
                <rect x="60" y="15" width="5" height="5" fill="black"/>
                <rect x="35" y="25" width="10" height="5" fill="black"/>
                <rect x="50" y="25" width="10" height="5" fill="black"/>
                <rect x="30" y="35" width="15" height="5" fill="black"/>
                <rect x="50" y="35" width="15" height="5" fill="black"/>
                <rect x="35" y="45" width="5" height="10" fill="black"/>
                <rect x="55" y="45" width="10" height="5" fill="black"/>
                <rect x="30" y="60" width="10" height="5" fill="black"/>
                <rect x="50" y="60" width="15" height="5" fill="black"/>
                <rect x="35" y="70" width="15" height="5" fill="black"/>
                <rect x="55" y="70" width="10" height="5" fill="black"/>
                <rect x="40" y="80" width="5" height="5" fill="black"/>
                <rect x="50" y="80" width="10" height="5" fill="black"/>
              </svg>
            </div>
            <p className="text-sm text-muted-foreground text-center">
              Position your device camera over the QR code
            </p>
          </div>

          {/* Status Info */}
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Session Status</span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="font-medium text-green-600">Active</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Students Present</span>
              <span className="font-semibold">{studentsPresent}/{totalStudents}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Time Remaining</span>
              <span className="font-semibold text-orange-600">{timeRemaining}</span>
            </div>
          </div>

          {/* Instructions */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex gap-3">
              <div className="w-5 h-5 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs font-bold">i</span>
              </div>
              <div className="space-y-2 text-sm">
                <p className="font-semibold text-yellow-900">Quick Instructions:</p>
                <ul className="space-y-1 text-yellow-800">
                  <li>• Open your camera app or QR scanner</li>
                  <li>• Point camera at the QR code above</li>
                  <li>• Wait for automatic detection</li>
                  <li>• Your attendance will be recorded instantly</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Refresh Button */}
          <Button
            variant="outline"
            className="w-full gap-2"
            onClick={() => console.log('Refreshing QR code')}
            data-testid="button-refresh-qr"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh QR
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
