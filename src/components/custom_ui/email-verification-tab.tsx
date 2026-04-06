"use client";
import { useState, useEffect, useRef } from "react";
import { authClient } from "@/lib/auth-client";
import { BetterAuthActionButton } from "./better-auth-action-button";
import { toast } from "sonner";

export default function EmailVerificationTab({
  user,
}: {
  user: { email: string; name: string } | null;
}) {
  const [timeToNextResend, setTimeToNextResend] = useState(30);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    // Only set up the interval if countdown is active
    if (timeToNextResend > 0) {
      intervalRef.current = setInterval(() => {
        setTimeToNextResend((prev) => {
          if (prev <= 1) {
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [timeToNextResend]);

  async function handleResendEmail() {
    if (!user?.email) {
      toast.error("No email address available");
      return { error: { message: "No email address available" } };
    }

    try {
      await authClient.sendVerificationEmail({
        email: user.email,
        callbackURL: "/",
      });

      // Reset countdown to 30 seconds
      setTimeToNextResend(30);

      return { error: null };
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Failed to send verification email";
      toast.error(errorMessage);
      return { error: { message: errorMessage } };
    }
  }

  const isCountdownActive = timeToNextResend > 0;

  return (
    <div>
      <p className="mb-4">
        We sent a verification link to{" "}
        <span className="font-semibold text-blue-600">{user?.email}</span>.
        Please check your email and click the link to verify your account.
      </p>
      <BetterAuthActionButton
        variant="outline"
        className="w-full"
        action={handleResendEmail}
        successMessage="Verification email sent! Please check your inbox."
        disabled={isCountdownActive}
      >
        {isCountdownActive
          ? `Resend in ${timeToNextResend}s`
          : "Resend verification email"}
      </BetterAuthActionButton>
    </div>
  );
}
