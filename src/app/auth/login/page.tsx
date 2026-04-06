"use client";
import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import SignInTab from "@/components/custom_ui/sign-in-tab";
import SignUpTab from "@/components/custom_ui/sign-up-tab";
import SocialAuthButtons from "@/components/custom_ui/social-auth-buttons";
import { useRouter } from "next/navigation";
import EmailVerificationTab from "@/components/custom_ui/email-verification-tab";

type Tab = "signin" | "signup" | "email-verification";
export default function LoginPage() {
  const [user, setUser] = useState<{ email: string; name: string } | null>(
    null,
  );
  const [selectedTab, setSelectedTab] = useState<Tab>("signin");

  function openEmailVerificationTab(
    user: { email: string; name: string } | null,
  ) {
    setUser(user);
    setSelectedTab("email-verification");
  }

  const router = useRouter();
  useEffect(() => {
    authClient.getSession().then((session) => {
      if (session.data != null) {
        router.push("/");
      }
    });
  }, [router]);

  return (
    <Tabs
      value={selectedTab}
      onValueChange={(t) => setSelectedTab(t as Tab)}
      className="mx-auto w-full my-6 px-4"
    >
      <TabsList>
        <TabsTrigger value="signin">Sign In</TabsTrigger>
        <TabsTrigger value="signup">Sign Up</TabsTrigger>{" "}
      </TabsList>
      <Card>
        <TabsContent value="signin">
          <CardHeader>
            <CardTitle className="text-2xl font-bold">Sign In</CardTitle>
          </CardHeader>
          <CardContent className="mb-2">
            <SignInTab />
          </CardContent>
          <Separator />
          <CardFooter className="grid grid-cols-2 gap-3">
            <SocialAuthButtons />
          </CardFooter>
        </TabsContent>
        <TabsContent value="signup">
          <CardHeader>
            <CardTitle className="text-2xl font-bold">Sign Up</CardTitle>
          </CardHeader>
          <CardContent>
            <SignUpTab openEmailVerificationTab={openEmailVerificationTab} />
          </CardContent>
        </TabsContent>
        <TabsContent value="email-verification">
          <CardHeader>
            <CardTitle className="text-2xl font-bold">
              Email Verification
            </CardTitle>
          </CardHeader>
          <CardContent>
            <EmailVerificationTab user={user} />
          </CardContent>
        </TabsContent>
      </Card>
    </Tabs>
  );
}
