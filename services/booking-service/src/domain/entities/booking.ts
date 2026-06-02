export type BookingStatus =
  | "requested"
  | "assigned"
  | "in_progress"
  | "completed"
  | "cancelled";

export type Booking = {
  id: string;
  customerId: string;
  carpenterId?: string;
  serviceType: string;
  address: string;
  latitude: number;
  longitude: number;
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
};
