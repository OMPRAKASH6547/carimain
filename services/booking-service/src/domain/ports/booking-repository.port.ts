import { Booking } from "../entities/booking";

export interface BookingRepositoryPort {
  create(booking: Booking): Promise<Booking>;
  findById(id: string): Promise<Booking | null>;
  listByCustomer(customerId: string): Promise<Booking[]>;
}
