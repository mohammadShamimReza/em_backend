import express from 'express';
import { auth_middleware } from '../../middleware/auth.middleware';
import { user_roles } from '../../utils/roles';
import { booking_controller } from './booking.controller';
const router = express.Router();

router.post(
  '/',
  auth_middleware(user_roles.organizer, user_roles.attendee),
  booking_controller.create_bookings,
);

router.get('/', booking_controller.get_all_bookings);
router.get('/:id', booking_controller.get_booking_by_id);

// router.get('/generateToken', booking_controller.generate_token);

const bookingRouter = router;
export default bookingRouter;
