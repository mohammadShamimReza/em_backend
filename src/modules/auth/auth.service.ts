import bcrypt from 'bcrypt';
import type { Response } from 'express';
import jwt from 'jsonwebtoken';
import pool from '../../config/db';
import env from '../../config/env';
import send_response from '../../utils/resType';


type TUserData = {
  name: string;
  email: string;
  password: string;
  role?: 'attendee' | 'organizer';
};

const sing_up = async (user_data: TUserData, res: Response) => {
  console.log('User data received for sign up:', user_data);
  const { name, email, role } = user_data;
  const existUser = await pool.query(`SELECT * FROM USERS WHERE email = $1`, [user_data.email]);
  if (existUser.rows.length > 0) {
    send_response(res, {
      statusCode: 409,
      success: false,
      message: 'email already registered',
      data: null,
      error: { email: user_data.email, message: 'email already registered' },
    });
  }
  const passHash = await bcrypt.hash(user_data.password, 8);
  const result = await pool.query(
    `INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, COALESCE($4, 'attendee')) RETURNING *`,
    [name, email, passHash, role],
  );
  delete result.rows[0].passowrd;
  return {
    id: result.rows[0].id,
    name: result.rows[0].name,
    email: result.rows[0].email,
    Role: result.rows[0].role,
    created_at: result.rows[0].created_at,
    updated_at: result.rows[0].updated_at,

  };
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
      data: null,
      error: {
        message: 'Invalid email or passord',
      },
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
      data: null,
      error: {
        message: 'Invalid email or passord',
      },
    });
  }
  const jwtPayload = {
    id: existUser.rows[0].id,
    role: existUser.rows[0].role,
  };
  const accessToken = await auth_service.generate_token(
    jwtPayload,
    env.JWT_ACCESS_TOKEN_SECRET,
    'sort',
  );
  const refreshToken = await auth_service.generate_token(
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
    expiresIn: expiresIN === 'sort' ? '2h' : '7d',
  });
  return token;
};

export const auth_service = {
  sing_up,
  log_in,
  generate_token,
};
