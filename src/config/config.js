const dotenv = require('dotenv');
const path = require('path');

const nodeEnv = process.env.NODE_ENV || 'dev';
dotenv.config({ path: path.join(__dirname, `../../.env.${nodeEnv}`) });

module.exports = {
  port: process.env.PORT || 3000,
  dbUrl: process.env.DATABASE_URL,
  env: nodeEnv
};