import type { Request, Response } from 'express';
import send_response from '../../utils/resType';
import { event_service } from './event.service';

const create_events = async (req: Request, res: Response) => {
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
    send_response(res, {
      statusCode: 500,
      success: false,
      message: 'Event not created',
      data: null,
      error: {
        message: 'Error occur during event create',
      },
    });
  }
};

const get_all_events = async (req: Request, res: Response) => {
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
    send_response(res, {
      statusCode: 500,
      success: false,
      message: 'Error getting all event',
      data: null,
      error: {
        message: 'Something went wrong during getting all event',
      },
    });
  }
};

const get_event_by_id = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    if (!id) {
      send_response(res, {
        statusCode: 400,
        success: false,
        message: 'invalid id',
        data: null,
        error: {
          message: 'Event id is invalid',
        },
      });
      return;
    }
    const result = await event_service.get_event_by_id(id);
    if (!result) {
      send_response(res, {
        statusCode: 404,
        success: false,
        message: 'Event not found',
        data: null,
        error: {
          message: 'Event not found',
        },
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
      message: 'Error in event retrive',
      data: null,
      error: {
        message: 'Something went wrong during getting event',
      },
    });
  }
};

const delete_event_by_id = async (req: Request, res: Response) => {
  try {
    const user_id = req?.user?.id;

    const id = req.params.id as string;
    if (!id) {
      send_response(res, {
        statusCode: 400,
        success: false,
        message: 'invalid id',
        data: null,
        error: {
          message: 'Id not found',
        },
      });
      return;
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
    send_response(res, {
      statusCode: 500,
      success: false,
      message: 'Error deleting event',
      data: null,
      error: {
        message: 'Error deleting event',
      },
    });
  }
};

const update_event = async (req: Request, res: Response) => {
  try {
    const user_id = req?.user?.id;
    const event_id = req.params.id as string;
    if (!event_id) {
      send_response(res, {
        statusCode: 400,
        success: false,
        message: 'invalid id',
        data: null,
        error: {
          message: 'Id is invalid',
        },
      });
      return;
    }
    const result = await event_service.update_event(
      event_id,
      user_id,
      req.body,
      res,
    );
    if (result) {
      send_response(res, {
        statusCode: 200,
        success: true,
        message: 'Event updated successfully',
        data: result,
      });
    }
  } catch (error) {
    send_response(res, {
      statusCode: 500,
      success: false,
      message: 'Error updating event',
      data: null,
      error: {
        message: 'Something went wrong during updating event',
      },
    });
  }
};

export const event_controller = {
  create_events,
  get_all_events,
  get_event_by_id,
  update_event,
  delete_event_by_id,
};