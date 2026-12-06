/** Local / staging / production Worker targets. Void forbids Wrangler named envs
 * (`CLOUDFLARE_ENV`); pick one flattened top-level target via `WORKER_TARGET`. */

export const WORKER_SHARED = {
  observability: {
    enabled: true,
  },
};

export const WORKER_ENVIRONMENTS = {
  local: {
    name: "ecobuiltconnect",
    vars: {
      APP_NAME: "ecobuiltconnect",
      ENVIRONMENT: "local",
    },
    d1_databases: [
      {
        binding: "DB",
        database_name: "ecobuiltconnect",
        migrations_dir: "./db/migrations",
      },
    ],
    r2_buckets: [
      {
        binding: "R2",
        bucket_name: "ecobuiltconnect",
      },
    ],
  },
  staging: {
    name: "ecobuiltconnect-staging",
    // No custom domain yet; served on workers.dev.
    workers_dev: true,
    vars: {
      APP_NAME: "ecobuiltconnect",
      ENVIRONMENT: "staging",
    },
    d1_databases: [
      {
        binding: "DB",
        database_name: "ecobuiltconnect-staging",
        migrations_dir: "./db/migrations",
      },
    ],
    r2_buckets: [
      {
        binding: "R2",
        bucket_name: "ecobuiltconnect-staging",
      },
    ],
  },
  production: {
    name: "ecobuiltconnect",
    // No custom domain yet; served on workers.dev.
    workers_dev: true,
    vars: {
      APP_NAME: "ecobuiltconnect",
      ENVIRONMENT: "production",
    },
    d1_databases: [
      {
        binding: "DB",
        database_name: "ecobuiltconnect",
        migrations_dir: "./db/migrations",
      },
    ],
    r2_buckets: [
      {
        binding: "R2",
        bucket_name: "ecobuiltconnect",
      },
    ],
  },
};

export type WorkerEnvironmentName = keyof typeof WORKER_ENVIRONMENTS;

export function resolveWorkerEnvironmentName(
  workerTarget = process.env.WORKER_TARGET,
): WorkerEnvironmentName {
  if (workerTarget === "staging" || workerTarget === "production") return workerTarget;
  return "local";
}
