import dotenv from 'dotenv';
import path from 'path';

dotenv.config({
  path: path.join(process.cwd(), '.env'),
});

 const env = {
   PORT: process.env.PORT || 5001,
   CONNECTION_STRING: process.env.CONNECTION_STRING || '',
 };


 export default env;