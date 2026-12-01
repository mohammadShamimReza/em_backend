import dotenv from 'dotenv';
dotenv.config();


 const env = {
   PORT: process.env.PORT || 5001,
   CONNECTION_STRING: process.env.CONNECTION_STRING || '',
 };


 export default env;