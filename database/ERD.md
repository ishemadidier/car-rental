-- Car Rental Management System - ERD (Entity Relationship Diagram)
-- MongoDB Document Structure (NoSQL)

/*
ERD DIAGRAM:

┌──────────────┐       ┌──────────────┐       ┌──────────────┐
│   USERS      │       │   CUSTOMERS  │       │    CARS      │
├──────────────┤       ├──────────────┤       ├──────────────┤
│ _id (PK)     │       │ _id (PK)     │       │ _id (PK)     │
│ username     │       │ name         │       │ model        │
│ email        │       │ phone        │       │ year         │
│ password     │       │ email        │       │ plateNumber  │
│ role         │       │ licenseNo    │       │ pricePerDay  │
│ createdAt    │       │ address      │       │ status       │
│ updatedAt    │       │ createdAt    │       │ imageURL     │
└──────────────┘       └──────────────┘       │ createdAt    │
         │                    │               │ updatedAt    │
         │                    │               └──────┬───────┘
         │                    │                      │
         │                    │     ┌────────────────┘
         │                    │     │
         │                    ▼     ▼
         │              ┌──────────────┐
         │              │   RENTALS    │
         │              ├──────────────┤
         │              │ _id (PK)     │
         │              │ carId (FK)   │────── references CARS
         │              │ customerId   │────── references CUSTOMERS
         │              │ startDate    │
         │              │ endDate      │
         │              │ totalAmount  │
         │              │ status       │
         │              │ createdAt    │
         │              └──────┬───────┘
         │                     │
         │                     │
         │                     ▼
         │              ┌──────────────┐
         │              │   PAYMENTS   │
         │              ├──────────────┤
         │              │ _id (PK)     │
         │              │ rentalId(FK) │────── references RENTALS
         │              │ amount       │
         │              │ paymentDate  │
         │              │ method       │
         │              │ status       │
         │              │ createdAt    │
         │              └──────────────┘

RELATIONSHIPS:
• User 1 ──┐
           ├── Manages Rentals, Cars, Customers, Payments
• Customer 1 ──┬ Many Rentals (1:N)
• Car 1 ───────┬ Many Rentals (1:N)
• Rental 1 ────┬ Many Payments (1:N)
*/
