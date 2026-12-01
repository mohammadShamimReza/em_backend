import { Pool } from "pg";
import env from "./env";

const connection_string = env.CONNECTION_STRING;

const pool = new Pool({
  connectionString: connection_string,
});

export default pool;
