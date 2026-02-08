## Author Royalty API

### Tech Stack
Node.js + Express with MVC structure and in-memory storage for simplicity and fast testing.

### Assumptions
- Data is static and stored in memory (no database).
- Withdrawals are not persisted after server restart.

### Time Spent
~5–6 hours including structure, validations, and testing.

### Live Endpoints
- GET /authors
- GET /authors/:id
- GET /authors/:id/sales
- POST /withdrawals
- GET /authors/:id/withdrawals
