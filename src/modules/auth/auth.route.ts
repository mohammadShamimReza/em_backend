import express, { type Request, type Response } from 'express';
import { auth_controller } from './auth.controller';
const router = express.Router();

router.post('/signup', auth_controller.sign_up);

router.post('/login', auth_controller.log_in);

// router.get('/generateToken', auth_controller.generate_token);

const authRouter = router
export default authRouter;
