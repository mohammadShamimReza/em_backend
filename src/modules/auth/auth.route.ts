import express, { type Request, type Response } from 'express';
const router = express.Router();

router.get('/signup', (req: Request, res: Response) => {
  res.send('Signup route');
});

const authRouter = router
export default authRouter;
