import type { Response } from 'express';
import pool from '../../config/db';
import send_response from '../../utils/resType';

const create_bookings = async (user_id: string, event_id: number, tickets_booked: number, res: Response) => {

  const eventData= await pool.query(`SELECT * FROM EVENTS WHERE id = $1`, [
    event_id,
  ]);
  if (!eventData.rows[0]) {
    send_response(res, {
      statusCode: 404,
      success: false,
      message: 'Event not found',
      data: null,
      error: {
        message: 'Event not found',
      },
    });
    return;
  }
  if(user_id === eventData.rows[0].organizer_id){
    send_response(res, {
      statusCode: 403,
      success: false,
      message: 'organizers cannot book their own events',
      data: null,
      error: {
        message: 'organizers cannot book their own events',
      },
    });
    return;
  }
    if(eventData.rows[0].date < new Date()){
    send_response(res, {
      statusCode: 400,
      success: false,
      message: 'Event has already occurred',
      data: null,
      error: {
        message: 'Event has already been started',
      },
    });
    return;
  }
  if(eventData.rows[0].available_seats < tickets_booked){
    send_response(res, {
      statusCode: 400,
      success: false,
      message: 'Sold Out / Insufficient seats',
      data: null,
      error: {
        message: 'Event tickets are already filledup! you are late bro',
      },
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








const get_all_bookings_by_user_id = async (user_id: string, res: Response) => {
  const all_bookings = await pool.query(
    `SELECT * FROM BOOKINGS INNER JOIN EVENTS ON BOOKINGS.event_id = EVENTS.id WHERE BOOKINGS.attendee_id = $1`,
    [user_id],
  );

  if (all_bookings.rows.length === 0) {
    send_response(res, {
      statusCode: 404,
      success: false,
      message: 'No bookings found for this user',
      data: null,
      error: {
        message: 'You donot make you booking yet',
      },
    });
    return [];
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
    send_response(res, {
      statusCode: 404,
      success: false,
      message: 'Booking not found',
      data: null,
      error: {
        message: 'Booking not found',
      },
    });
    return;
  }

  if (user_id !== bookingData.rows[0].attendee_id) {
    send_response(res, {
      statusCode: 403,
      success: false,
      message: 'booking belongs to another user',
      data: null,
      error: {
        message: 'booking belongs to another user',
      },
    });
    return;
  }

  if (bookingData.rows[0].status === 'cancelled') {
    send_response(res, {
      statusCode: 409,
      success: false,
      message: 'Booking is already cancelled',
      data: null,
      error: {
        message: 'Booking is already cancelled',
      },
    });
    return;
  }

  if (bookingData.rows[0].date < new Date()) {
    send_response(res, {
      statusCode: 400,
      success: false,
      message: 'A booking cannot be cancelled after the event has started',
      data: null,
      error: {
        message: 'A booking cannot be cancelled after the event has started',
      },
    });
    return;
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
