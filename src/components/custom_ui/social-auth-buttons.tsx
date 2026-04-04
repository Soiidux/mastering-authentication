"use client";
import { oAuthProviders ,oAuthProviderDetails} from "@/lib/o-auth-providers";
import { authClient } from "@/lib/auth-client";
import { BetterAuthActionButton } from "./better-auth-action-button";
export default function SocialAuthButtons() {
  return oAuthProviders.map((provider) => {
    const Icon = oAuthProviderDetails[provider].icon;
    return(
      <BetterAuthActionButton variant="outline" key={provider} action={() => authClient.signIn.social({provider, callbackURL: "/"})}>
        <Icon />
        {oAuthProviderDetails[provider].name}
      </BetterAuthActionButton>);
  })
}