export default function ResetPasswordTemplate({ firstName, resetUrl }: { firstName: string; resetUrl: string }) {
  return (
    <div>
      <h1>Reset your password, {firstName}</h1>
      <p>Please click the link below to reset your password:</p>
      <a href={resetUrl}>Reset Password</a>
    </div>
  );
}