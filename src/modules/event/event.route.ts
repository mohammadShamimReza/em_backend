import express from 'express';
import { auth_middleware } from '../../middleware/auth.middleware';
import { user_roles } from '../../utils/roles';
import { event_controller } from './event.controller';
const router = express.Router();

router.post('/', auth_middleware(user_roles.organizer), event_controller.create_events);

router.get('/', event_controller.get_all_events);
router.get('/:id', event_controller.get_event_by_id);
router.patch(
  '/:id',
  auth_middleware(user_roles.organizer),
  event_controller.update_event,
);

router.delete(
  '/:id',
  auth_middleware(user_roles.organizer),
  event_controller.delete_event_by_id,
);



// router.get('/generateToken', event_controller.generate_token);

const eventRouter = router;
export default eventRouter;
