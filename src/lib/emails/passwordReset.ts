import resend from "./resend";
import ResetPasswordTemplate from "@/components/custom_ui/reset-password-template";
import config from "@/config";
export async function sendPasswordResetEmail(user : { name: string, email: string }, resetUrl: string) {
  const { data } = await resend.emails.send({
    from: `${config.resend.from}`,
    to: user.email,
    subject: "Reset your password",
    react: ResetPasswordTemplate({ name: user.name, resetUrl }),
  });
  console.log(`Password reset email sent: ${data?.id}`);
}