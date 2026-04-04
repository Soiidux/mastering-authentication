import { DiscordIcon, GitHubIcon } from "@/components/custom_ui/o-auth-icons";
import { ComponentProps, ElementType } from "react";

export const oAuthProviders = ["github", "discord"] as const;
export type OAuthProvider = (typeof oAuthProviders)[number];

export const oAuthProviderDetails: Record<OAuthProvider, {
  name: string;
  icon: ElementType<ComponentProps<"svg">>
}> = {
  github: {
    name: "GitHub",
    icon: GitHubIcon,
  },
  discord: {
    name: "Discord",
    icon: DiscordIcon,
  },
}