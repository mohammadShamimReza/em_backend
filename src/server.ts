import app from './app';
import pool from './config/db';
import env from './config/env';
import { BookingSchema, EventSchema, UserSchema } from './config/schema';

const main = async () => {
  try {
    await pool.query(UserSchema);
    await pool.query(EventSchema);
    await pool.query(BookingSchema);
    app.listen(env.PORT, () => {
      console.log(`Server is running on port ${env.PORT} NOW`);
    });
  } catch (error) {
    console.error('Error starting the server:', error);
  }
};

main();
