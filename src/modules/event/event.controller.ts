import type { NextFunction, Request, Response } from 'express';
import { InAppError } from '../../utils/InAppError';
import send_response from '../../utils/resType';
import { event_service } from './event.service';

const create_events = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const organizer_id = req?.user?.id;
    const result = await event_service.create_events(
      { ...req.body, organizer_id },
      res,
    );
    send_response(res, {
      statusCode: 201,
      success: true,
      message: 'Event created successfully',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const get_all_events = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    console.log('Request received to get all events'); // Log when the request is received
    const result = await event_service.get_all_events();

    send_response(res, {
      statusCode: 200,
      success: true,
      message: 'Events retrieved successfully',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const get_event_by_id = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = req.params.id as string;
    if (!id) {
      throw new InAppError(400, 'invalid id');
    }
    const result = await event_service.get_event_by_id(id);
    if (!result) {
      throw new InAppError(404, 'Event not found');
    }

    send_response(res, {
      statusCode: 200,
      success: true,
      message: 'Events retrieved successfully',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const delete_event_by_id = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user_id = req?.user?.id;

    const id = req.params.id as string;
    if (!id) {
      throw new InAppError(400, 'invalid id');
    }
    const result = await event_service.delete_event_by_id(id, user_id, res);
    if (result === true) {
      send_response(res, {
        statusCode: 200,
        success: true,
        message: 'Event deleted successfully',
        data: null,
      });
    }
  } catch (error) {
    next(error);
  }
};

const update_event = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user_id = req?.user?.id;
    const event_id = req.params.id as string;
    if (!event_id) {
      throw new InAppError(400, 'invalid id');
    }

    const result = await event_service.update_event(
      event_id,
      user_id,
      req.body,
      res,
    );
    console.log(result, 'this is result');
    send_response(res, {
      statusCode: 200,
      success: true,
      message: 'Event updated successfully',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const event_controller = {
  create_events,
  get_all_events,
  get_event_by_id,
  update_event,
  delete_event_by_id,
};
