import type { NextFunction, Request, Response } from 'express';
import send_response from '../../utils/resType';
import { auth_service } from './auth.service';

const sign_up = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await auth_service.sing_up(req.body, res);
    send_response(res, {
      statusCode: 201,
      success: true,
      message: 'User registered successfully',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const log_in = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await auth_service.log_in(req.body, res);
    const { ...userWithoutRefreshToken } = result;

    // res.cookie('refreshToken', refreshToken, {
    //   secure: false,
    //   httpOnly: true,
    //   sameSite: 'lax',
    //   path: '/',
    //   domain: 'localhost',
    // });
    send_response(res, {
      statusCode: 200,
      success: true,
      message: 'Login successful',
      data: userWithoutRefreshToken,
    });
  } catch (error) {
    next(error);
  }
};

export const auth_controller = {
  sign_up,
  log_in,
};
