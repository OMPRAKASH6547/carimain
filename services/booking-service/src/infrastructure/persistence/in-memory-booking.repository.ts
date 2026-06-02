import { BaseRepository } from "@cariman/shared";
import { Booking } from "../../domain/entities/booking";
import { BookingRepositoryPort } from "../../domain/ports/booking-repository.port";

export class InMemoryBookingRepository
  extends BaseRepository<Booking>
  implements BookingRepositoryPort
{
  protected readonly tableName = "bookings";
  private readonly bookings = new Map<string, Booking>();

  async create(booking: Booking): Promise<Booking> {
    this.bookings.set(booking.id, booking);
    return booking;
  }

  async findById(id: string): Promise<Booking | null> {
    return this.bookings.get(id) ?? null;
  }

  async listByCustomer(customerId: string): Promise<Booking[]> {
    return [...this.bookings.values()].filter((b) => b.customerId === customerId);
  }
}
