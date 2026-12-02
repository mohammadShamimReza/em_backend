import type { Response } from "express";

type Tres<T> = {
  statusCode: number;
  success: boolean;
  message: string;
  data?: T;
  error?: any;
}

const send_response = <T>(
  res: Response,
  { statusCode, success, message, data, error }: Tres<T>,
) => {

  if (!error) {
    res.status(statusCode).json({
      success,
      message,
      data,
      error,
    });
  } else {
    res.status(statusCode).json({
      success,
      message,
      data: { error },
    });
  }
};

export default send_response;