import type { Request, Response } from 'express';
import send_response from '../../utils/resType';
import { event_service } from './event.service';

const create_events = async (req: Request, res: Response) => {
  try {
    const organizer_id = req?.user?.id;
    const result = await event_service.create_events({ ...req.body, organizer_id }, res);
    send_response(res, {
      statusCode: 201,
      success: true,
      message: 'Event created successfully',
      data: result,
    });
  } catch (error) {
    console.log('Error occurred during sign up:', error);
    send_response(res, {
      statusCode: 500,
      success: false,
      message: 'Error signing up user',
      error,
    });
  }
};

const log_in = async (req: Request, res: Response) => {
  try {
    const result = await event_service.log_in(req.body, res);
    const { refreshToken, ...userWithoutRefreshToken } = result;

    res.cookie('refreshToken', refreshToken, {
      secure: false, // http -> false , https -> true / In Production -> true
      httpOnly: true, // Prevent XSS attack
      sameSite: 'lax', // "none" , "strict", "lax" -> CSRF
      // maxAge
      path: '/',
      domain: 'localhost', // .example.com
    });
    send_response(res, {
      statusCode: 200,
      success: true,
      message: 'Login successful',
      data: userWithoutRefreshToken,
    });
  } catch (error) {
    send_response(res, {
      statusCode: 500,
      success: false,
      message: 'Error logging in user',
      error,
    });
  }
};


export const event_controller = {
  create_events,
  log_in,

};
