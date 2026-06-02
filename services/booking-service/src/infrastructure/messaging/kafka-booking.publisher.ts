import { EventPublisher } from "@cariman/shared";
import { Booking } from "../../domain/entities/booking";
import { BookingEventPublisherPort } from "../../domain/ports/booking-event-publisher.port";

const TOPIC = "booking.requested";

export class KafkaBookingPublisher implements BookingEventPublisherPort {
  constructor(private readonly publisher: EventPublisher) {}

  async publishBookingRequested(booking: Booking): Promise<void> {
    await this.publisher.publish(TOPIC, booking.id, {
      event: TOPIC,
      bookingId: booking.id,
      customerId: booking.customerId,
      serviceType: booking.serviceType,
      latitude: booking.latitude,
      longitude: booking.longitude,
      status: booking.status,
      occurredAt: new Date().toISOString()
    });
  }
}
