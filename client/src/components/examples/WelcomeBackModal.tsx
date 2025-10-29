import { useState } from 'react';
import WelcomeBackModal from '../WelcomeBackModal';
import { Button } from '@/components/ui/button';

export default function WelcomeBackModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-8">
      <Button onClick={() => setOpen(true)} data-testid="button-open-modal">
        Open Welcome Modal
      </Button>
      <WelcomeBackModal
        open={open}
        onOpenChange={setOpen}
        onSignIn={(email, password, rememberMe) => {
          console.log('Sign in:', { email, password, rememberMe });
          setOpen(false);
        }}
      />
    </div>
  );
}
