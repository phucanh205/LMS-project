import { useState } from 'react';
import QRScanModal from '../QRScanModal';
import { Button } from '@/components/ui/button';

export default function QRScanModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-8">
      <Button onClick={() => setOpen(true)}>Open QR Modal</Button>
      <QRScanModal open={open} onOpenChange={setOpen} />
    </div>
  );
}
