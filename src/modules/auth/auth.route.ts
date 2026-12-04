import express from 'express';
import zod_validate from '../../utils/zodValidate';
import { auth_controller } from './auth.controller';
import { longin_schema, sign_up_schema } from './auth.validation';
const router = express.Router();

router.post('/signup', zod_validate(sign_up_schema), auth_controller.sign_up);

router.post('/login', zod_validate(longin_schema), auth_controller.log_in);

const authRouter = router;
export default authRouter;
