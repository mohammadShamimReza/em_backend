import bcrypt from 'bcrypt';
import type { Response } from 'express';
import pool from '../../config/db';
import send_response from '../../utils/resType';

type TUserData = {
  name: string;
  email: string;
  password: string;
  Role?: 'attendee' | 'organizer';
};

const sing_up = async (user_data: TUserData, res: Response) => {
  console.log('User data received for sign up:', user_data);
  const existUser = await pool.query(`SELECT * FROM USERS WHERE email = $1`, [user_data.email]);
  if (existUser.rows.length > 0) {
    send_response(res, {
      statusCode: 409,
      success: false,
      message: 'email already registered',
    });
  }
  const passHash = await bcrypt.hash(user_data.password, 8);
  const result = await pool.query(
    `INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, COALESCE($4, 'attendee')) RETURNING *`,
    [user_data.name, user_data.email, passHash, user_data.Role]
  );
  return {
    id: result.rows[0].id,
    name: result.rows[0].name,
    email: result.rows[0].email,
    Role: result.rows[0].role,
    created_at: result.rows[0].created_at,
    updated_at: result.rows[0].updated_at,

  };
};

const log_in = () => {};
const generate_token = () => {};

export const auth_service = {
  sing_up,
  log_in,
  generate_token,
};
