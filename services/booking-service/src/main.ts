import {
  createApp,
  createEventPublisher,
  createLogger,
  loadEnv
} from "@cariman/shared";
import { CreateBookingUseCase } from "./application/use-cases/create-booking.use-case";
import { GetBookingUseCase } from "./application/use-cases/get-booking.use-case";
import { InMemoryBookingRepository } from "./infrastructure/persistence/in-memory-booking.repository";
import { KafkaBookingPublisher } from "./infrastructure/messaging/kafka-booking.publisher";
import { BookingController } from "./interfaces/http/booking.controller";
import { createBookingRoutes } from "./interfaces/http/booking.routes";

const env = loadEnv("booking-service");
const logger = createLogger(env.serviceName);

const bookingRepository = new InMemoryBookingRepository();
const eventPublisher = createEventPublisher(logger, env.kafkaBrokers);
const bookingEventPublisher = new KafkaBookingPublisher(eventPublisher);

const createBookingUseCase = new CreateBookingUseCase(bookingRepository, bookingEventPublisher);
const getBookingUseCase = new GetBookingUseCase(bookingRepository);
const bookingController = new BookingController(createBookingUseCase, getBookingUseCase);

const app = createApp({
  serviceName: env.serviceName,
  logger,
  routes: createBookingRoutes(bookingController)
});

const server = app.listen(env.port, () => {
  logger.info("Service started", { port: env.port });
});

process.on("SIGTERM", async () => {
  await eventPublisher.disconnect();
  server.close();
});
