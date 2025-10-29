import VerificationCodeInput from '../VerificationCodeInput';

export default function VerificationCodeInputExample() {
  return (
    <div className="p-8">
      <VerificationCodeInput
        onComplete={(code) => console.log('Code completed:', code)}
        onChange={(code) => console.log('Code changed:', code)}
      />
    </div>
  );
}
