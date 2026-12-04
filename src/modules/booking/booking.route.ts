import express from 'express';
import { auth_middleware } from '../../middleware/auth.middleware';
import { user_roles } from '../../utils/roles';
import zod_validate from '../../utils/zodValidate';
import { booking_controller } from './booking.controller';
import { create_booking_schema } from './booking.validation';
const router = express.Router();

router.post(
  '/',
  auth_middleware(user_roles.organizer, user_roles.attendee),
  zod_validate(create_booking_schema),

  booking_controller.create_bookings,
);

router.get(
  '/',
  auth_middleware(user_roles.organizer, user_roles.attendee),
  booking_controller.get_all_bookings_by_user_id,
);

router.patch(
  '/:id/cancel',
  auth_middleware(user_roles.organizer, user_roles.attendee),
  booking_controller.cancel_booking_by_id,
);

const bookingRouter = router;
export default bookingRouter;
