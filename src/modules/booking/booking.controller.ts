import type { Request, Response } from 'express';
import send_response from '../../utils/resType';
import { booking_service } from './booking.service';

const create_bookings = async (req: Request, res: Response) => {
  try {
    const user_id = req?.user?.id as string;
    const { event_id } = req.body as { event_id: number };
    const {tickets_booked} = req.body as { tickets_booked: number };
    const result = await booking_service.create_bookings(
      user_id,
      event_id,
      tickets_booked,
      res,
    );
    send_response(res, {
      statusCode: 201,
      success: true,
      message: 'Tickets booked successfully',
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

const get_all_bookings = async (req: Request, res: Response) => {
  try {
    console.log('Request received to get all bookings'); // Log when the request is received
    const result = await booking_service.get_all_bookings();

    send_response(res, {
      statusCode: 200,
      success: true,
      message: 'Events retrieved successfully',
      data: result,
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

const get_booking_by_id = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    if (!id) {
      send_response(res, {
        statusCode: 400,
        success: false,
        message: 'invalid id',
      });
      return;
    }
    const result = await booking_service.get_booking_by_id(id);
    if (!result) {
      send_response(res, {
        statusCode: 404,
        success: false,
        message: 'Booking not found',
      });
      return;
    }

    send_response(res, {
      statusCode: 200,
      success: true,
      message: 'Events retrieved successfully',
      data: result,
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

export const booking_controller = {
  create_bookings,
  get_all_bookings,
  get_booking_by_id,
};
