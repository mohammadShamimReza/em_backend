import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import pool from '../config/db';
import env from '../config/env';
import send_response from '../utils/resType';
import { type IRole } from '../utils/roles';
export const auth_middleware = (...roles: IRole[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const authHeader = req.headers['authorization'];

      const token = authHeader?.startsWith('Bearer ')
        ? authHeader.split(' ')[1]
        : authHeader;
      if (!token) {
        send_response(res, {
          statusCode: 401,
          success: false,
          message: 'expired or invalid token',
          data: null,
          error: 'Unauthorized',
        });
        return;
      }

      const decode_token = jwt.verify(
        token,
        env.JWT_ACCESS_TOKEN_SECRET as string,
      ) as { id: string; role: IRole };
      if (!decode_token) {
        send_response(res, {
          statusCode: 401,
          success: false,
          message: 'Unauthorized',
          data: null,
          error: 'Unauthorized',
        });
        return;
      }

      const getUser = await pool.query(`SELECT * FROM USERS WHERE id = $1`, [
        decode_token.id,
      ]);
      if (!getUser.rows[0]) {
        send_response(res, {
          statusCode: 400,
          success: false,
          message: 'User not found',
          data: null,
          error: 'User not found',
        });
        return;
      }

      if (roles.length && !roles.includes(decode_token.role)) {
        send_response(res, {
          statusCode: 403,
          success: false,
          message: 'Forbidden',
          data: null,
          error: 'Forbidden',
        });
        return;
      }

      req.user = decode_token;

      next();
    } catch (error) {
      throw error;
    }
  };
};
