import { createApp, createLogger, loadEnv } from "@cariman/shared";
import { createServiceRoutes } from "./interfaces/http/routes";

const env = loadEnv("notification-service");
const logger = createLogger(env.serviceName);

const app = createApp({
  serviceName: env.serviceName,
  logger,
  routes: createServiceRoutes(env.serviceName)
});

app.listen(env.port, () => {
  logger.info("Service started", { port: env.port });
});
