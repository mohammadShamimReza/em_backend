import type { Response } from 'express';
import pool from '../../config/db';
import send_response from '../../utils/resType';
import type { IBooking } from './booking.interface';

const create_bookings = async (user_id: string, event_id: number, tickets_booked: number, res: Response) => {

  const eventData= await pool.query(`SELECT * FROM EVENTS WHERE id = $1`, [
    event_id,
  ]);
  if(user_id === eventData.rows[0].organizer_id){
    send_response(res, {
      statusCode: 403,
      success: false,
      message: 'organizers cannot book their own events',
    });
    return;
  }
    if(eventData.rows[0].date < new Date()){
    send_response(res, {
      statusCode: 400,
      success: false,
      message: 'Event has already occurred',
    });
    return;
  }
  if(eventData.rows[0].available_seats < tickets_booked){
    send_response(res, {
      statusCode: 400,
      success: false,
      message: 'Sold Out / Insufficient seats',
    });
    return;
  }

  const total_price = eventData.rows[0].price * tickets_booked;

  const event_update = await pool.query(
    `UPDATE EVENTS SET available_seats = available_seats - $1 WHERE id = $2 RETURNING *`,
    [tickets_booked, event_id],
  );

  const result = await pool.query(
    `INSERT INTO BOOKINGS (event_id, attendee_id, tickets_booked, total_price, status) VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    [event_id, user_id, tickets_booked, total_price, 'confirmed'],
  );
  return { result: result.rows[0] };
};








const get_all_bookings = async (): Promise<IBooking[]> => {
  const all_bookings = await pool.query(`SELECT * FROM EVENTS`);

  return all_bookings.rows;
};

const get_booking_by_id = async (id: string): Promise<IBooking | null> => {
  const booking = await pool.query(
    `SELECT * FROM EVENTS  INNER JOIN USERS ON EVENTS.organizer_id = users.id WHERE EVENTS.id = $1`,
    [id],
  );
  console.log('Booking retrieved from database:', booking.rows[0]); // Log the retrieved booking
  if (!booking.rows[0]) {
    return null;
  }
  return {
    id: booking.rows[0].id,
    title: booking.rows[0].title,
    description: booking.rows[0].description,
    category: booking.rows[0].category,
    date: booking.rows[0].date,
    location: booking.rows[0].location,
    total_seats: booking.rows[0].total_seats,
    available_seats: booking.rows[0].available_seats,
    price: booking.rows[0].price,
    organizer_id: booking.rows[0].organizer_id,
    organizer: {
      id: booking.rows[0].organizer_id,
      name: booking.rows[0].name,
      email: booking.rows[0].email,
    },
    created_at: booking.rows[0].created_at,
    updated_at: booking.rows[0].updated_at,
  };
};

export const booking_service = {
  create_bookings,
  get_all_bookings,
  get_booking_by_id,
};
