import { type NextFunction, type Request, type Response } from 'express';

const golbal_error_handler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const message = err.message || 'Somethig went wrong! Please try again later.';
  res.status(500).json({
    status: 'error',
    message,
  });
  next();
};

export default golbal_error_handler;
