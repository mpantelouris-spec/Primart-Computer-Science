import knex from 'knex';
import knexConfig from '../../knexfile';
import logger from '../utils/logger';

const environment = process.env.NODE_ENV || 'development';
const config = knexConfig[environment as keyof typeof knexConfig];

if (!config) {
  throw new Error(`Invalid NODE_ENV: ${environment}`);
}

const db = knex(config);

// Test database connection
db.raw('SELECT 1')
  .then(() => {
    logger.info('Database connected successfully');
  })
  .catch((error) => {
    logger.error('Failed to connect to database:', error);
    process.exit(1);
  });

export default db;
