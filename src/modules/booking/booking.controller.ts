import type { NextFunction, Request, Response } from 'express';
import send_response from '../../utils/resType';
import { booking_service } from './booking.service';

const create_bookings = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user_id = req?.user?.id as string;
    const { event_id } = req.body as { event_id: number };
    const { tickets_booked } = req.body as { tickets_booked: number };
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
    next(error);
  }
};

const get_all_bookings_by_user_id = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user_id = req?.user?.id as string;
    const result = await booking_service.get_all_bookings_by_user_id(
      user_id,
      res,
    );

    send_response(res, {
      statusCode: 200,
      success: true,
      message: 'Bookings retrieved successfully',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const cancel_booking_by_id = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const booking_id = req.params.id as string;
    const user_id = req?.user?.id as string;
    const result = await booking_service.cancel_booking_by_id(
      booking_id,
      user_id,
      res,
    );

    send_response(res, {
      statusCode: 200,
      success: true,
      message: 'Booking cancelled successfully',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const booking_controller = {
  create_bookings,
  get_all_bookings_by_user_id,
  cancel_booking_by_id,
};
