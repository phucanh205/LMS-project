import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Shield, ArrowLeft, Check } from 'lucide-react';
import VerificationCodeInput from '@/components/VerificationCodeInput';

export default function VerificationPage() {
  const [code, setCode] = useState('');
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes in seconds
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (timeLeft <= 0) {
      setCanResend(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleCodeComplete = (completedCode: string) => {
    console.log('Verification code completed:', completedCode);
    setCode(completedCode);
  };

  const handleResend = () => {
    console.log('Resend code clicked');
    setTimeLeft(120);
    setCanResend(false);
    setCode('');
  };

  const handleConfirm = () => {
    console.log('Confirm clicked with code:', code);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <div className="w-full max-w-md space-y-8">
        <div className="flex justify-end">
          <div className="p-3 bg-primary/10 rounded-full">
            <Shield className="w-6 h-6 text-primary" />
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Enter Verification Code</h1>
          <p className="text-sm text-muted-foreground">
            We send a 4-digit code to <span className="font-medium text-foreground">name@edu.vn</span>
          </p>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Verification Code</label>
            <VerificationCodeInput
              onComplete={handleCodeComplete}
              onChange={setCode}
            />
          </div>

          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              Didnt Get it ?{' '}
              <button
                type="button"
                onClick={handleResend}
                disabled={!canResend}
                className={`font-medium ${
                  canResend
                    ? 'text-destructive hover:underline'
                    : 'text-muted-foreground cursor-not-allowed'
                }`}
                data-testid="button-resend"
              >
                Resend Code
              </button>
            </p>
          </div>

          <div className="bg-[#C3F4D9]/30 border border-[#C3F4D9] rounded-lg p-4 flex items-start gap-3">
            <div className="p-1 bg-[#C3F4D9] rounded">
              <Check className="w-4 h-4 text-green-900" />
            </div>
            <p className="text-sm text-foreground">
              For your security, Code will be expired in{' '}
              <span className="font-semibold">{formatTime(timeLeft)} minutes</span>
            </p>
          </div>

          <div className="flex gap-3">
            <Link href="/signin" className="flex-1">
              <Button
                variant="outline"
                className="w-full h-12"
                data-testid="button-back"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <Button
              onClick={handleConfirm}
              disabled={code.length !== 4}
              className="flex-1 h-12 bg-[#C3F4D9] text-green-900 hover:bg-[#C3F4D9]/90"
              data-testid="button-confirm"
            >
              <Check className="w-4 h-4 mr-2" />
              Confirm
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
