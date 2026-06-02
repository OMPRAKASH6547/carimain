import { NotFoundError } from "@cariman/shared";
import { Booking } from "../../domain/entities/booking";
import { BookingRepositoryPort } from "../../domain/ports/booking-repository.port";

export class GetBookingUseCase {
  constructor(private readonly bookingRepository: BookingRepositoryPort) {}

  async execute(bookingId: string): Promise<Booking> {
    const booking = await this.bookingRepository.findById(bookingId);
    if (!booking) {
      throw new NotFoundError("Booking not found");
    }
    return booking;
  }
}
