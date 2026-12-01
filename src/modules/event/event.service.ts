import bcrypt from 'bcrypt';
import type { Response } from 'express';
import jwt from 'jsonwebtoken';
import pool from '../../config/db';
import env from '../../config/env';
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
  return { result : result.rows[0]};
};

const log_in = async (
  user_data: { email: string; password: string },
  res: Response,
) => {
  const existUser = await pool.query(`SELECT * FROM USERS WHERE email = $1`, [
    user_data.email,
  ]);
  if (existUser.rows.length === 0) {
    send_response(res, {
      statusCode: 401,
      success: false,
      message: 'invalid email or password',
    });
  }
  const isPasswordValid = await bcrypt.compare(
    user_data.password,
    existUser.rows[0].password,
  );
  if (!isPasswordValid) {
    send_response(res, {
      statusCode: 401,
      success: false,
      message: 'invalid email or password',
    });
  }
  const jwtPayload = {
    id: existUser.rows[0].id,
    role: existUser.rows[0].role,
  };
  const accessToken = await event_service.generate_token(
    jwtPayload,
    env.JWT_ACCESS_TOKEN_SECRET,
    'sort',
  );
  const refreshToken = await event_service.generate_token(
    jwtPayload,
    env.JWT_REFRESH_TOKEN_SECRET,
    'long',
  );

  return {
    refreshToken,
    token: accessToken,
    user: {
      id: existUser.rows[0].id,
      name: existUser.rows[0].name,
      email: existUser.rows[0].email,
      role: existUser.rows[0].role,
    },
  };
};
const generate_token = async (
  payload: { id: string; role: string },
  secret: string,
  expiresIN: string,
) => {
  const token = jwt.sign(payload, secret, {
    expiresIn: expiresIN === 'sort' ? '15m' : '7d',
  });
  return token;
};

export const event_service = {
  create_events,
  log_in,
  generate_token,
};
