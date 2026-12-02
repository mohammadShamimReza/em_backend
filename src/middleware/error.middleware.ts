import { type NextFunction, type Request, type Response } from 'express';
import jwt from 'jsonwebtoken';
import send_response from '../utils/resType';
import logger from './logger.middleware';

const golbal_error_handler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  console.error('Error occurred:', err);
  const message = err.message || 'Somethig went wrong! Please try again later.';
  logger(req, res, next, `Error: ${message}`);
  if (err instanceof jwt.TokenExpiredError) {
    const e = new Error('token expired');
    console.log(e, 'this is error');
    send_response(res, {
      statusCode: 401,
      success: false,
      message: 'expired or invalid token',
    });
    throw e;
  } else {
    res.status(500).json({
      status: 'error',
      message: 'Somethig went wrong',
    });
  }
  next();
};

export default golbal_error_handler;
