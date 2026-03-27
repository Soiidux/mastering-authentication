import dotenv from "dotenv";
dotenv.config();

type DbConfig = {
  url: string;
}

type Config = {
  db: DbConfig;
}

const dbConfig: DbConfig = {
  url: process.env.DATABASE_URL!,
};

const config: Config = {
  db: dbConfig,
};

export default config;
