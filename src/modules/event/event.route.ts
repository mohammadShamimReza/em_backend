import express from 'express';
import { auth_middleware } from '../../middleware/auth.middleware';
import { user_roles } from '../../utils/roles';
import { event_controller } from './event.controller';
const router = express.Router();

router.post('/', auth_middleware(user_roles.organizer), event_controller.create_events);

router.post('/login', event_controller.log_in);

// router.get('/generateToken', event_controller.generate_token);

const eventRouter = router;
export default eventRouter;
