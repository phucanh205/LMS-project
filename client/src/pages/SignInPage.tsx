import { useState } from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { SiGoogle } from 'react-icons/si';
import { Eye, EyeOff } from 'lucide-react';
import AuthLayout from '@/components/AuthLayout';

export default function SignInPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Sign in submitted:', { email, password, rememberMe });
  };

  const handleGoogleSignIn = () => {
    console.log('Google sign in clicked');
  };

  return (
    <AuthLayout>
      <div className="space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Sign in your Account</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="User123@edu.vn"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              data-testid="input-email"
              className="h-12"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="User123@edu.vn"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                data-testid="input-password"
                className="h-12 pr-10"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                data-testid="button-toggle-password"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            <div className="flex justify-end">
              <Link href="/forgot-password">
                <button
                  type="button"
                  className="text-sm text-foreground hover:text-primary transition-colors"
                  data-testid="link-forgot-password"
                >
                  Forgot Password?
                </button>
              </Link>
            </div>
          </div>

          <Button type="submit" className="w-full h-12 bg-muted text-foreground hover:bg-muted/90" data-testid="button-signin">
            Sign in
          </Button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-background px-2 text-muted-foreground">Or sign in with</span>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            className="w-full h-12"
            onClick={handleGoogleSignIn}
            data-testid="button-google-signin"
          >
            <SiGoogle className="mr-2 h-5 w-5" />
          </Button>

          <p className="text-center text-sm text-muted-foreground">
            Dont have account ?{' '}
            <Link href="/signup">
              <button type="button" className="text-destructive hover:underline font-medium" data-testid="link-signup">
                Sign up
              </button>
            </Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  );
}
