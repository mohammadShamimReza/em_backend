import type { Response } from 'express';
import pool from '../../config/db';
import { InAppError } from '../../utils/InAppError';

const create_bookings = async (user_id: string, event_id: number, tickets_booked: number, res: Response) => {

  const eventData= await pool.query(`SELECT * FROM EVENTS WHERE id = $1`, [
    event_id,
  ]);
  if (!eventData.rows[0]) {
                     throw new InAppError(404, 'Event not found');


  }
  if (user_id === eventData.rows[0].organizer_id) {
    throw new InAppError(403, 'organizers cannot book their own events');
  }
  if (eventData.rows[0].date < new Date()) {
    throw new InAppError(400, 'Event has already occurred');
  }
  if (eventData.rows[0].available_seats < tickets_booked) {
    throw new InAppError(400, 'Sold Out / Insufficient seats');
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








const get_all_bookings_by_user_id = async (user_id: string, res: Response) => {
  const all_bookings = await pool.query(
    `SELECT * FROM BOOKINGS INNER JOIN EVENTS ON BOOKINGS.event_id = EVENTS.id WHERE BOOKINGS.attendee_id = $1`,
    [user_id],
  );

  if (all_bookings.rows.length === 0) {
                     throw new InAppError(
                       404,
                       'You donot make you booking yet',
                     );


  }

  const result = all_bookings.rows.map((booking) => {
    const {
      id,
      event_id,
      attendee_id,
      tickets_booked,
      total_price,
      status,
      created_at,
      updated_at,
      title,
      description,
      category,
      date,
      location,
      total_seats,
      available_seats,
      price,
      organizer_id,
    } = booking;


    return {
      id,
      event: {
        id: event_id,
        title,
        date,
        location,
      },
      tickets_booked,
      total_price,
      status,
      created_at,
    };
  });

  return result;
};


const cancel_booking_by_id = async (
  booking_id: string,
  user_id: string,
  res: Response,
) => {
  const bookingData = await pool.query(`SELECT * FROM BOOKINGS WHERE id = $1`, [
    booking_id,
  ]);
  console.log(bookingData, 'tis is booking data');
  if (!bookingData.rows[0]) {
                 throw new InAppError(400, 'Booking not found');


  }

  if (user_id !== bookingData.rows[0].attendee_id) {
             throw new InAppError(400, 'Booking belongs to another user');


  }

  if (bookingData.rows[0].status === 'cancelled') {
         throw new InAppError(400, 'Booking is already cancelled');

  }

  if (bookingData.rows[0].date < new Date()) {
                throw new InAppError(
                  400,
                  'A booking cannot be cancelled after the event has started',
                );


  }

  const event_id = bookingData.rows[0].event_id;
  const tickets_booked = bookingData.rows[0].tickets_booked;

  const event_update = await pool.query(
    `UPDATE EVENTS SET available_seats = available_seats + $1 WHERE id = $2 RETURNING *`,
    [tickets_booked, event_id],
  );

  const result = await pool.query(
    `UPDATE BOOKINGS SET status = 'cancelled' WHERE id = $1 RETURNING *`,
    [booking_id],
  );
  return { result: result.rows[0] };
};

export const booking_service = {
  create_bookings,
  get_all_bookings_by_user_id,
  cancel_booking_by_id,
};
