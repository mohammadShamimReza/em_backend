import cookieParser from 'cookie-parser';
import cors from 'cors';
import express, {
  Router,
  type Application,
  type NextFunction,
  type Request,
  type Response,
} from 'express';
import helmet from 'helmet';
import golbal_error_handler from './middleware/error.middleware';
import authRouter from './modules/auth/auth.route';
import bookingRouter from './modules/booking/booking.route';
import eventRouter from './modules/event/event.route';
import { InAppError } from './utils/InAppError';
const app: Application = express();

app.use(express.json());
app.use(express.text());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(Router({ caseSensitive: true, strict: true }));
app.use(helmet());
// app.use(logger);
//const corsOptions = {
//   origin: 'http://localhost:5001',
//   optionsSuccessStatus: 200,
// };



// app.use(cors(corsOptions));

app.get('/', (req: Request, res: Response, next: NextFunction) => {
  res.send('Server is running!');
});
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/events', eventRouter);
app.use('/api/v1/bookings', bookingRouter);
app.use((req, res, next) => {
  throw new InAppError(404, `Route ${req.originalUrl} not found`);
});
app.use(golbal_error_handler);

export default app;
