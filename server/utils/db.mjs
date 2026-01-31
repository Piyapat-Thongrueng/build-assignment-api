// Create PostgreSQL Connection Pool here !
import * as pg from "pg";
const { Pool } = pg.default;
const dbPassword = process.env.DB_PASSWORD;

const connectionPool = new Pool({
  connectionString: `postgresql://postgres:${dbPassword}@localhost:5432/lms-assignment`,
});

export default connectionPool;
