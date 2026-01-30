// Create PostgreSQL Connection Pool here !
import * as pg from "pg";
const { Pool } = pg.defaults;

const connectionPool = new Pool({
  connectionString:
    "postgresql://your-db-username:your-db-password@localhost:5432/your-db-name",
});

export default connectionPool;
