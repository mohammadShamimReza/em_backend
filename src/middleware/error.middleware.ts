import { type NextFunction, type Request, type Response } from 'express';
import jwt from 'jsonwebtoken';
import { z } from 'zod';

const golbal_error_handler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const message = err.message || 'Somethig went wrong! Please try again later.';
  const statusCode = err.status || 500;
  // logger(req, res, next, `Error: ${message}`);
  if (err instanceof jwt.TokenExpiredError) {
    res.status(401).json({
      success: false,
      message: err.message,
    });
  } else if (err instanceof z.ZodError) {
    console.log(err, 'this is error from zod');
    res.status(401).json({
      success: false,
      message: z.prettifyError(err),
    });
  } else {
    res.status(statusCode).json({
      success: false,
      message: message,
    });
  }
};

export default golbal_error_handler;
