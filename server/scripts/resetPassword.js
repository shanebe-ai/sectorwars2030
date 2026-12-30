// Reset a user's password for local testing.
// Usage, from server/: node scripts/resetPassword.js <username> <new password>
// Database settings come from server/.env, same as the server
// (DATABASE_URL, or DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD).
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const bcrypt = require('bcrypt');
const { Pool } = require('pg');

const [username, newPassword] = process.argv.slice(2);
if (!username || !newPassword) {
  console.error('Usage: node scripts/resetPassword.js <username> <new password>');
  process.exit(1);
}

const pool = process.env.DATABASE_URL
  ? new Pool({ connectionString: process.env.DATABASE_URL })
  : new Pool({
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432', 10),
      database: process.env.DB_NAME || 'tradewars',
      user: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD,
    });

async function resetPassword() {
  const hash = await bcrypt.hash(newPassword, 10);
  const result = await pool.query('UPDATE users SET password_hash = $1 WHERE username = $2', [hash, username]);
  if (result.rowCount === 0) {
    console.error(`No user named ${username}`);
    process.exitCode = 1;
  } else {
    console.log(`Password updated for ${username}`);
  }
}

resetPassword()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
