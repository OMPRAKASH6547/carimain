# API Examples

## Auth Service (port 3001)

### Login

```http
POST http://localhost:3001/auth/login
Content-Type: application/json

{
  "email": "admin@cariman.com",
  "password": "Password123!"
}
```

### Refresh token

```http
POST http://localhost:3001/auth/refresh
Content-Type: application/json

{
  "refreshToken": "<refresh_token>"
}
```

### Current user

```http
GET http://localhost:3001/auth/me
Authorization: Bearer <access_token>
```

## Booking Service (port 3004)

### Create booking

```http
POST http://localhost:3004/bookings
Content-Type: application/json

{
  "customerId": "cust_123",
  "serviceType": "furniture_repair",
  "address": "MG Road, Bangalore",
  "latitude": 12.97,
  "longitude": 77.59
}
```

### Get booking

```http
GET http://localhost:3004/bookings/<booking_id>
```
