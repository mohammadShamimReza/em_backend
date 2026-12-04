import type { Response } from 'express';
import pool from '../../config/db';
import { InAppError } from '../../utils/InAppError';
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
  if (
    !title ||
    !description ||
    !category ||
    !date ||
    !location ||
    !total_seats ||
    !price
  ) {
            throw new InAppError(400, 'validation failure');
  }
  const available_seats = total_seats;
  const result = await pool.query(
    `INSERT INTO EVENTS (title, description, category, date, location, total_seats, available_seats, price, organizer_id) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`,
    [
      title,
      description,
      category,
      date,
      location,
      total_seats,
      available_seats,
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

const update_event = async (
  event_id: string,
  user_id: string,
  event_data: Partial<IEvent>,
  res: Response,
) => {

  const event = await pool.query(`SELECT * FROM EVENTS WHERE id = $1`, [
    event_id,
  ]);
  console.log(event.rows.length, 'this is event fromewa');

  if (event.rows.length === 0) {
  throw new InAppError(404, 'Event not found');
  }
  if (String(user_id) !== String(event.rows[0].organizer_id)) {
    throw new InAppError(403, 'You are not the owner to update this event');
  }
  const {
    title,
    description,
    category,
    date,
    location,
    total_seats,

    price,
  } = event_data;
  if (
    !title &&
    !description &&
    !category &&
    !date &&
    !location &&
    !total_seats &&
    !price
  ) {

    throw new InAppError(400, 'No fields to update');
  }
  let available_seats = null;
  if (total_seats) {

    const sold = event.rows[0].total_seats - event.rows[0].available_seats;
    console.log(sold, 'this is the sold tickets');
    if (sold > total_seats) {
          throw new InAppError(
            400,
            'Cannot reduce total seats lower then the number of sold tickets',
          );


    }
    available_seats = total_seats - sold;
  }

  const updated_event = await pool.query(
    `UPDATE EVENTS SET title = COALESCE($1, title), description = COALESCE($2, description), category = COALESCE($3, category), date = COALESCE($4, date), location = COALESCE($5, location), total_seats = COALESCE($6, total_seats), available_seats = COALESCE($7, available_seats), price = COALESCE($8, price), updated_at = NOW() WHERE id = $9 RETURNING *`,
    [
      event_data.title,
      event_data.description,
      event_data.category,
      event_data.date,
      event_data.location,
      event_data.total_seats,
      available_seats,
      event_data.price,
      event_id,
    ],
  );

  return updated_event.rows[0];
};

const delete_event_by_id = async (
  id: string,
  user_id: string,
  res: Response,
) => {
  const event = await pool.query(`SELECT * FROM EVENTS WHERE id = $1`, [id]);
  if (event.rows.length === 0) {
       throw new InAppError(404, 'Event not found');

  }
  if (String(user_id) !== String(event.rows[0].organizer_id)) {
    throw new InAppError(403, 'You are not the owner to delete this event');
  }

  const conferm_event = await pool.query(
    `SELECT * FROM EVENTS INNER JOIN BOOKINGS ON EVENTS.id = BOOKINGS.event_id WHERE EVENTS.id = $1 AND BOOKINGS.status = 'confirmed'`,
    [id],
  );
  if (conferm_event.rows.length > 0) {
    throw new InAppError(400, 'Cannot delete event with confirmed bookings');
  }
  await pool.query(`DELETE FROM EVENTS WHERE id = $1`, [id]);

  return true;
};

export const event_service = {
  create_events,
  get_all_events,
  get_event_by_id,
  update_event,
  delete_event_by_id,
};

