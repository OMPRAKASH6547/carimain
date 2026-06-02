import { Request, Response, NextFunction } from "express";
import { validate } from "@cariman/shared";
import { z } from "zod";
import { CreateBookingUseCase } from "../../application/use-cases/create-booking.use-case";
import { GetBookingUseCase } from "../../application/use-cases/get-booking.use-case";

const createBookingSchema = z.object({
  customerId: z.string().min(1),
  serviceType: z.string().min(2),
  address: z.string().min(5),
  latitude: z.number(),
  longitude: z.number()
});

export class BookingController {
  constructor(
    private readonly createBookingUseCase: CreateBookingUseCase,
    private readonly getBookingUseCase: GetBookingUseCase
  ) {}

  create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const body = validate(createBookingSchema, req.body);
      const booking = await this.createBookingUseCase.execute(body);
      res.status(201).json({ success: true, data: booking });
    } catch (error) {
      next(error);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const booking = await this.getBookingUseCase.execute(req.params.id);
      res.status(200).json({ success: true, data: booking });
    } catch (error) {
      next(error);
    }
  };
}
