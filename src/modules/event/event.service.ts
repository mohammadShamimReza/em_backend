import type { Response } from 'express';
import pool from '../../config/db';
import send_response from '../../utils/resType';
import type { IEvent } from './event.interface';

const create_events = async (event_data: IEvent, res: Response) => {
  const {
    title,
    description,
    category,
    date,
    location,
    total_seats,
    price,
    organizer_id,
  } = event_data;
  const available_seats = total_seats;
  const result = await pool.query(
    `INSERT INTO EVENTS (title, description, category, date, location, total_seats, available_seats, price, organizer_id) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`,
    [
      title,
      description,
      category,
      date,
      location,
      available_seats,
      total_seats,
      price,
      organizer_id,
    ],
  );
  return { result: result.rows[0] };
};

const get_all_events = async (): Promise<IEvent[]> => {
  const all_events = await pool.query(`SELECT * FROM EVENTS`);

  return all_events.rows;
};

const get_event_by_id = async (id: string): Promise<IEvent | null> => {
  const event = await pool.query(
    `SELECT * FROM EVENTS  INNER JOIN USERS ON EVENTS.organizer_id = users.id WHERE EVENTS.id = $1`,
    [id],
  );
  console.log('Event retrieved from database:', event.rows[0]); // Log the retrieved event
  if (!event.rows[0]) {
    return null;
  }
  return {
    id: event.rows[0].id,
    title: event.rows[0].title,
    description: event.rows[0].description,
    category: event.rows[0].category,
    date: event.rows[0].date,
    location: event.rows[0].location,
    total_seats: event.rows[0].total_seats,
    available_seats: event.rows[0].available_seats,
    price: event.rows[0].price,
    organizer_id: event.rows[0].organizer_id,
    organizer: {
      id: event.rows[0].organizer_id,
      name: event.rows[0].name,
      email: event.rows[0].email,
    },
    created_at: event.rows[0].created_at,
    updated_at: event.rows[0].updated_at,
  };
};

const delete_event_by_id = async (
  id: string,
  user_id: string,
  res: Response,
) => {
  const event = await pool.query(`SELECT * FROM EVENTS WHERE id = $1`, [id]);
  if (event.rows.length === 0) {
    send_response(res, {
      statusCode: 404,
      success: false,
      message: 'Event not found',
    });
    return;
  }
  if (user_id !== event.rows[0].organizer_id) {
    send_response(res, {
      statusCode: 403,
      success: false,
      message: 'You are not the owner to delete this event',
    });
    return;
  }

  const conferm_event = await pool.query(
    `SELECT * FROM EVENTS INNER JOIN BOOKINGS ON EVENTS.id = BOOKINGS.event_id WHERE EVENTS.id = $1 AND BOOKINGS.status = 'confirmed'`,
    [id],
  );
  if (conferm_event.rows.length > 0) {
    send_response(res, {
      statusCode: 400,
      success: false,
      message: 'Cannot delete event with confirmed bookings',
    });
    return;
  }
  console.log(conferm_event.rows, 'this is the data we have got');
  await pool.query(`DELETE FROM EVENTS WHERE id = $1`, [id]);

  return true;
};

export const event_service = {
  create_events,
  get_all_events,
  get_event_by_id,
  delete_event_by_id,
};

