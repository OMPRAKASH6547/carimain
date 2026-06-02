export type LogLevel = "debug" | "info" | "warn" | "error";

export type Logger = {
  debug: (message: string, meta?: Record<string, unknown>) => void;
  info: (message: string, meta?: Record<string, unknown>) => void;
  warn: (message: string, meta?: Record<string, unknown>) => void;
  error: (message: string, meta?: Record<string, unknown>) => void;
};

export function createLogger(serviceName: string): Logger {
  const write = (level: LogLevel, message: string, meta?: Record<string, unknown>) => {
    const payload = {
      level,
      service: serviceName,
      message,
      timestamp: new Date().toISOString(),
      ...meta
    };
    console.log(JSON.stringify(payload));
  };

  return {
    debug: (message, meta) => write("debug", message, meta),
    info: (message, meta) => write("info", message, meta),
    warn: (message, meta) => write("warn", message, meta),
    error: (message, meta) => write("error", message, meta)
  };
}
