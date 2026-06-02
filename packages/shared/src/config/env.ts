export type ServiceEnv = {
  nodeEnv: string;
  serviceName: string;
  port: number;
  redisUrl?: string;
  kafkaBrokers?: string;
  databaseUrl?: string;
  jwtSecret: string;
};

export function loadEnv(serviceName: string): ServiceEnv {
  return {
    nodeEnv: process.env.NODE_ENV ?? "development",
    serviceName,
    port: Number(process.env.PORT ?? 3000),
    redisUrl: process.env.REDIS_URL,
    kafkaBrokers: process.env.KAFKA_BROKERS,
    databaseUrl: process.env.DATABASE_URL,
    jwtSecret: process.env.JWT_SECRET ?? "dev-secret-change-in-production"
  };
}
