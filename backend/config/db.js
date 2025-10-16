import "dotenv/config";
import { createPool } from "mysql2";

const pool = createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

const promisePool = pool.promise();

// Testaa yhteys heti
(async () => {
  try {
    const [rows] = await promisePool.query("SELECT 1 + 1 AS test");
    console.log("Tietokanta yhdistetty, testitulos:", rows[0].test);
  } catch (err) {
    console.error("Virhe tietokantayhteydessä:", err.message);
  }
})();

export default promisePool;
