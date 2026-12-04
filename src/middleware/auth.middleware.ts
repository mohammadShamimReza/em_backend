import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import pool from '../config/db';
import env from '../config/env';
import { InAppError } from '../utils/InAppError';
import { type IRole } from '../utils/roles';
export const auth_middleware = (...roles: IRole[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const authHeader = req.headers['authorization'];

      const token = authHeader?.startsWith('Bearer ')
        ? authHeader.split(' ')[1]
        : authHeader;
      if (!token) {
        throw new InAppError(401, 'expired or invalid token');
      }

      const decode_token = jwt.verify(
        token,
        env.JWT_ACCESS_TOKEN_SECRET as string,
      ) as { id: string; role: IRole };

      if (!decode_token) {
        throw new InAppError(401, 'Unauthorized');
      }

      const getUser = await pool.query(`SELECT * FROM USERS WHERE id = $1`, [
        decode_token.id,
      ]);
      if (!getUser.rows[0]) {
      throw new InAppError(400, 'User not found');

      }

      if (roles.length && !roles.includes(decode_token.role)) {
      throw new InAppError(403, 'Forbidden');

      }

      req.user = decode_token;

      next();
    } catch (error) {
      throw error;
    }
  };
};
