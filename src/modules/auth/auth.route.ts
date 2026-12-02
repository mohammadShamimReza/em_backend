import express from 'express';
import { auth_controller } from './auth.controller';
const router = express.Router();

router.post('/signup', auth_controller.sign_up);

router.post('/login', auth_controller.log_in);

const authRouter = router;
export default authRouter;
