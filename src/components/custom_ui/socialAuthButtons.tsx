"use client";
import { oAuthProviders ,oAuthProviderDetails} from "@/lib/o-auth-providers";
import { Button } from "../ui/button";
import { authClient } from "@/lib/auth-client";
export default function SocialAuthButtons() {
  return oAuthProviders.map((provider) => {
    const Icon = oAuthProviderDetails[provider].icon;
    return(
      <Button variant="outline" key={provider} onClick ={()=>{authClient.signIn.social({provider, callbackURL: "/"})}}>
        <Icon />
        {oAuthProviderDetails[provider].name}
      </Button>);
  })
}