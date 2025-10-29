import AuthLayout from '../AuthLayout';

export default function AuthLayoutExample() {
  return (
    <AuthLayout>
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-4">Example Content</h1>
        <p className="text-muted-foreground">
          This is where auth forms would appear
        </p>
      </div>
    </AuthLayout>
  );
}
