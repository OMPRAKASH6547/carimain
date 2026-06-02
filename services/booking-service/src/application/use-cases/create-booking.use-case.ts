import { randomUUID } from "crypto";
import { Booking } from "../../domain/entities/booking";
import { BookingRepositoryPort } from "../../domain/ports/booking-repository.port";
import { BookingEventPublisherPort } from "../../domain/ports/booking-event-publisher.port";

export type CreateBookingInput = {
  customerId: string;
  serviceType: string;
  address: string;
  latitude: number;
  longitude: number;
};

export class CreateBookingUseCase {
  constructor(
    private readonly bookingRepository: BookingRepositoryPort,
    private readonly eventPublisher: BookingEventPublisherPort
  ) {}

  async execute(input: CreateBookingInput): Promise<Booking> {
    const now = new Date().toISOString();
    const booking: Booking = {
      id: randomUUID(),
      customerId: input.customerId,
      serviceType: input.serviceType,
      address: input.address,
      latitude: input.latitude,
      longitude: input.longitude,
      status: "requested",
      createdAt: now,
      updatedAt: now
    };

    const saved = await this.bookingRepository.create(booking);
    await this.eventPublisher.publishBookingRequested(saved);
    return saved;
  }
}
