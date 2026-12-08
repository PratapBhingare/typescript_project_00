import dotenv from "dotenv";
dotenv.config();

function requireENV(variable: string): string {
  const envar = process.env[variable];
  if (!envar) {
    throw new Error(`Missing required environment variable: ${variable}`);
  }
  return envar;
}

interface Env {
  MONGO_URI: string;
}

const ENV: Readonly<Env> = {
  MONGO_URI: requireENV("MONGO_URI"),
};

export default ENV;
