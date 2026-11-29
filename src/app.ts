import cors from 'cors';
import express, { Router, type Application, type Request, type Response } from 'express';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
export const app: Application = express();

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(Router({ caseSensitive: true, strict: true }));
app.use(helmet());

 app.get('/routes', (req: Request, res: Response) => {
  res.status(200).json({
    routes: ['/user'],
  });
});

app.get('/', (req: Request, res: Response) => {
  res.send('Hello shamim!!');
});

