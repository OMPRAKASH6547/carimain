export type UserRole = "customer" | "carpenter" | "admin";
export type KycStatus = "pending" | "submitted" | "verified" | "rejected";
export type BookingStatus =
  | "requested"
  | "assigned"
  | "accepted"
  | "in_progress"
  | "completed"
  | "cancelled";
export type PaymentStatus = "pending" | "authorized" | "captured" | "failed" | "refunded";
export type NotificationChannel = "push" | "sms" | "email" | "in_app" | "whatsapp";

export type AuthUser = {
  id: string;
  email: string;
  phone?: string;
  passwordHash: string;
  role: UserRole;
  mfaEnabled: boolean;
  loginAttempts: number;
  lockedUntil?: string;
};

export type UserProfile = {
  userId: string;
  fullName: string;
  avatarUrl?: string;
  address?: string;
  city?: string;
  preferences: Record<string, unknown>;
  kycStatus: KycStatus;
  kycDocumentUrl?: string;
};

export type CarpenterProfile = {
  userId: string;
  bio?: string;
  skills: string[];
  ratingAvg: number;
  jobsCompleted: number;
  isAvailable: boolean;
  serviceRadiusKm: number;
  latitude?: number;
  longitude?: number;
  hourlyRate: number;
};

export type Booking = {
  id: string;
  customerId: string;
  carpenterId?: string;
  serviceType: string;
  address: string;
  latitude: number;
  longitude: number;
  status: BookingStatus;
  priceEstimate?: number;
  finalPrice?: number;
  scheduledAt?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
};

export type Payment = {
  id: string;
  bookingId: string;
  customerId: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  providerRef?: string;
  idempotencyKey: string;
};

export type Notification = {
  id: string;
  userId: string;
  channel: NotificationChannel;
  title: string;
  body: string;
  status: string;
  metadata: Record<string, unknown>;
  readAt?: string;
  createdAt: string;
};

export type Review = {
  id: string;
  bookingId: string;
  reviewerId: string;
  revieweeId: string;
  rating: number;
  comment?: string;
  flagged: boolean;
};

export type ChatMessage = {
  id: string;
  roomId: string;
  senderId: string;
  message: string;
  readAt?: string;
  createdAt: string;
};

export type Dispute = {
  id: string;
  bookingId: string;
  raisedBy: string;
  reason: string;
  status: string;
  resolution?: string;
};

export type AnalyticsEvent = {
  id: string;
  eventType: string;
  userId?: string;
  payload: Record<string, unknown>;
  occurredAt: string;
};
