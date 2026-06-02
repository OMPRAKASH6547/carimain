import { Router } from "express";
import { BookingController } from "./booking.controller";

export function createBookingRoutes(controller: BookingController): Router {
  const router = Router();
  router.post("/bookings", controller.create);
  router.get("/bookings/:id", controller.getById);
  return router;
}
