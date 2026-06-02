import { Booking } from "../entities/booking";

export interface BookingEventPublisherPort {
  publishBookingRequested(booking: Booking): Promise<void>;
}
