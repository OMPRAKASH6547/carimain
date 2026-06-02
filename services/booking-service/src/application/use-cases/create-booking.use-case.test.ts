import { describe, expect, it } from "vitest";
import { CreateBookingUseCase } from "./create-booking.use-case";
import { InMemoryBookingRepository } from "../../infrastructure/persistence/in-memory-booking.repository";
import { KafkaBookingPublisher } from "../../infrastructure/messaging/kafka-booking.publisher";
import { createEventPublisher, createLogger } from "@cariman/shared";

describe("CreateBookingUseCase", () => {
  it("creates booking and publishes event", async () => {
    const logger = createLogger("booking-service-test");
    const repo = new InMemoryBookingRepository();
    const publisher = new KafkaBookingPublisher(createEventPublisher(logger));
    const useCase = new CreateBookingUseCase(repo, publisher);

    const booking = await useCase.execute({
      customerId: "cust_1",
      serviceType: "furniture_repair",
      address: "MG Road, Bangalore",
      latitude: 12.97,
      longitude: 77.59
    });

    expect(booking.id).toBeTruthy();
    expect(booking.status).toBe("requested");
  });
});
