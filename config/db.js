import { createPool } from 'mysql2/promise';
import { existsSync, readFileSync } from 'fs';
import dotenv from 'dotenv';

dotenv.config();

// Base database configuration
const dbConfig = {
  host: process.env.DB_HOST ,
  port: process.env.DB_PORT ,
  user: process.env.DB_USER ,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
};

if (process.env.DB_CA_CERT_PATH && existsSync(process.env.DB_CA_CERT_PATH)) {
  dbConfig.ssl = {
    ca: readFileSync(process.env.DB_CA_CERT_PATH),
    rejectUnauthorized: true
  };
} else if (process.env.DB_HOST && process.env.DB_HOST.includes('aivencloud.com')) {
  // For Aiven databases, SSL is typically required
  dbConfig.ssl = {
    rejectUnauthorized: false
  };
}

// Create connection pool
const pool = createPool(dbConfig);

// Test database connection
const testConnection = async () => {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Database connected successfully');
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    return false;
  }
};

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🔄 Closing database connections...');
  await pool.end();
  console.log('✅ Database connections closed');
  process.exit(0);
});

export default {
  pool,
  testConnection
};