import { type NextFunction, type Request, type Response } from 'express';
import jwt from 'jsonwebtoken';
import send_response from '../utils/resType';

const golbal_error_handler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const message = err.message || 'Somethig went wrong! Please try again later.';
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
      message,
    });
  }
  next();
};

export default golbal_error_handler;
