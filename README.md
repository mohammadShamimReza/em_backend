# Event_Management_backend

## Techstack:
1. node.js
2. express.js
3. postgresql
4. typeScript

## setup
1. Download / clone the repo
2. got to the rood directory ``` cd em_backend```
3. set up .env file, follow .env.example file
2. run ``` npm i &&  npm run dev ```
3. server is running


## REST API
## 📡 API Documentation

**Base URL:**
```text
https://em-backend-one.vercel.app/api/v1
```

### Authentication APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/v1auth/signup` | Register a new user | Public |
| POST | `/api/v1/auth/login` | Login user | Public |

### Event APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/v1/events` | Get all events | Public |
| GET | `/api/v1/events/:id` | Get event details | Public |
| POST | `/api/v1events` | Create an event | Organizer |
| PATCH | `/api/v1/events/:id` | Update an event | Organizer |
| DELETE | `/api/v1/events/:id` | Delete an event | Organizer |

### Booking APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/v1/bookings` | Book event tickets | Attendee/Organizer |
| GET | `/api/v1/bookings` | Get user bookings | Authenticated |
| PATCH | `/api/bookings/:id/cancel` | Cancel a booking | Authenticated |
|  |  |  |  |

### Example Request

**Get all events**

```http
GET https://em-backend-one.vercel.app/api/v1/events
```

**Example using cURL:**

```bash
{
  "success": true,
  "message": "Events retrieved successfully",
  "data": [
    {
      "id": 1,
      "title": "TypeScript Advanced Architecture",
      "description": "Deep dive into enterprise TS patterns and modular design.",
      "category": "tech",
      "date": "2026-12-10T10:00:00.000Z",
      "location": "Dhaka Tech Hub",
      "total_seats": 50,
      "available_seats": 50,
      "price": "1500.00",
      "organizer_id": 1,
      "created_at": "2026-11-15T10:30:00.000Z",
      "updated_at": "2026-11-15T10:30:00.000Z"
    }
  ]
}
```



## Interview video links
1. [JWT Authentication Flow](www.youtube.com)
2. [Role-Based Authorization](www.youtube.com)
