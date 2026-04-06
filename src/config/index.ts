import dotenv from "dotenv";
dotenv.config();

type DbConfig = {
  url: string;
}

type AppConfig = {
  port: number;
  platform: "dev" | "prod";
  url: string
}

type AuthConfig = {
  secret: string;
  url: string;
}

type ArcjetConfig = {
  apiKey: string;
  env: string;
}

type SocialConfig = {
  github: {
    clientId: string;
    clientSecret: string;
  };
  discord: {
    clientId: string;
    clientSecret: string;
  };
}

type ResendConfig = {
  apiKey: string;
  from: string;
}

type Config = {
  db: DbConfig;
  app: AppConfig;
  auth: AuthConfig;
  arcjet: ArcjetConfig;
  social: SocialConfig;
  resend: ResendConfig;
}

const dbConfig: DbConfig = {
  url: process.env.DATABASE_URL!,
};

const appConfig: AppConfig = {
  port: Number(process.env.PORT!),
  platform: process.env.PLATFORM as "dev" | "prod",
  url: process.env.APP_URL!,
}

const authConfig: AuthConfig = {
  secret: process.env.BETTER_AUTH_SECRET!,
  url: process.env.BETTER_AUTH_URL!,
}

const arcjetConfig: ArcjetConfig = {
  apiKey: process.env.ARCJET_API_KEY!,
  env: process.env.ARCJET_ENV!,
}

const socialConfig: SocialConfig = {
  github: {
    clientId: process.env.GITHUB_CLIENT_ID!,
    clientSecret: process.env.GITHUB_CLIENT_SECRET!,
  },
  discord: {
    clientId: process.env.DISCORD_CLIENT_ID!,
    clientSecret: process.env.DISCORD_CLIENT_SECRET!,
  },
};

const resendConfig: ResendConfig = {
  apiKey: process.env.RESEND_API_KEY!,
  from: process.env.RESEND_FROM!,
};

const config: Config = {
  db: dbConfig,
  app: appConfig,
  auth: authConfig,
  arcjet: arcjetConfig,
  social: socialConfig,
  resend: resendConfig,
};

export default config;
