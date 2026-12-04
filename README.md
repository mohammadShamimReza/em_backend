# Event_Management_backend
It is a event management backend service for manage event. where organizer can manage events and user can book and cancel the booking.
Here is the [URL](https://em-backend-one.vercel.app/)


## Techstack:
1. node.js
2. express.js
3. postgresql
4. typeScript


## Erd diagram
![schema_erd](./images/erp.png)

## env setup
PORT=5001
CONNECTION_STRING=connection string to you database
JWT_ACCESS_TOKEN_SECRET=your access token secret
JWT_REFRESH_TOKEN_SECRET=your refresh access token secret

## server setup
1. Download / clone the repo
2. got to the repo and run ``` cd em_backend```
3. create ```.env``` file and follow ```.env.example``` file
2. run ``` npm i &&  npm run dev ```
3. server is running




## REST APIs
##  API Documentation

**Base URL:**
```text
https://em-backend-one.vercel.app/api/v1
```

### Authentication APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/v1/auth/signup` | Register a new user | Public |
| POST | `/api/v1/auth/login` | Login user | Public |

### Event APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/v1/events` | Get all events | Public |
| GET | `/api/v1/events/:id` | Get event details | Public |
| POST | `/api/v1/events` | Create an event | Organizer |
| PATCH | `/api/v1/events/:id` | Update an event | Organizer |
| DELETE | `/api/v1/events/:id` | Delete an event | Organizer |

### Booking APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/v1/bookings` | Book event tickets | Attendee/Organizer |
| GET | `/api/v1/bookings` | Get user bookings | Authenticated |
| PATCH | `/api/v1/bookings/:id/cancel` | Cancel a booking | Authenticated |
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
1. [JWT Authentication Flow](https://drive.google.com/file/d/1fm2f4DkUrLJ1q4Tc2OLhAz5Kq7E4pWHn/view?usp=sharing)
2. [Role-Based Authorization](https://drive.google.com/file/d/17I86XoJ0Aerhb4qDETTWwOFWb5Bkm6d1/view?usp=sharing)
