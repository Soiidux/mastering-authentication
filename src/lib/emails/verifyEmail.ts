import resend from "./resend";
import VerificationEmailTemplate from "../../components/custom_ui/verification-email-template";
import config from "@/config";

// Debug logging for email sending
const DEBUG = process.env.NODE_ENV === "development";

export async function sendVerificationEmail(
  user: { name: string | null; email: string | undefined },
  verificationUrl: string,
) {
  if (DEBUG) {
    console.log("[sendVerificationEmail] Starting email send...");
    console.log("[sendVerificationEmail] User:", {
      name: user.name,
      email: user.email,
    });
    console.log("[sendVerificationEmail] Verification URL:", verificationUrl);
    console.log("[sendVerificationEmail] Resend config:", {
      from: config.resend.from,
      apiKey: config.resend.apiKey?.substring(0, 8) + "...",
    });
  }

  try {
    if (!user.email) {
      const errorMsg = "[sendVerificationEmail] User email is required";
      console.error(errorMsg);
      throw new Error(errorMsg);
    }

    if (DEBUG) {
      console.log("[sendVerificationEmail] Calling resend.emails.send...");
    }

    const { data, error } = await resend.emails.send({
      from: config.resend.from,
      to: user.email,
      subject: "Verify your email",
      react: VerificationEmailTemplate({ name: user.name, verificationUrl }),
    });

    if (DEBUG) {
      console.log("[sendVerificationEmail] Resend response:", { data, error });
    }

    if (error) {
      console.error(
        "[sendVerificationEmail] Failed to send verification email:",
        error,
      );
      throw error;
    }

    console.log("[sendVerificationEmail] ✓ Verification email sent:", data?.id);
    console.log("[sendVerificationEmail] ✓ To:", user.email);
    console.log("[sendVerificationEmail] ✓ From:", config.resend.from);

    // Important note about test domain
    if (config.resend.from.includes("onboarding@resend.dev")) {
      console.log(
        "[sendVerificationEmail] ⚠️ Using Resend test domain. Check https://resend.com/emails to view sent emails.",
      );
    }
  } catch (error) {
    console.error("[sendVerificationEmail] ✗ Error:", error);
    if (error instanceof Error) {
      console.error("[sendVerificationEmail] ✗ Error message:", error.message);
      console.error("[sendVerificationEmail] ✗ Error stack:", error.stack);
    }
    throw error;
  }
}
