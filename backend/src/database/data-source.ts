import "reflect-metadata";
import "dotenv/config";
import { DataSource, DataSourceOptions } from "typeorm";
import { parseEnv, shouldUseDatabaseSsl } from "../config/env";
import { ALL_ENTITIES } from "./entities";
import { InitialSchema1734200000000 } from "./migrations/1734200000000-InitialSchema";

export function buildDataSourceOptions(env = parseEnv()): DataSourceOptions {
  const sslEnabled = shouldUseDatabaseSsl(env.DATABASE_URL, env.DB_SSL);
  return {
    type: "postgres",
    url: env.DATABASE_URL,
    ssl: sslEnabled ? { rejectUnauthorized: false } : false,
    synchronize: false,
    logging: env.DB_LOGGING === "true",
    entities: ALL_ENTITIES,
    migrations: [InitialSchema1734200000000],
    migrationsTableName: "typeorm_migrations",
    extra: {
      max: env.DB_POOL_MAX,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 10_000,
    },
  };
}

export const AppDataSource = new DataSource(buildDataSourceOptions());
