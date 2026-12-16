'use strict';

// Startup entry point for MilesHub / cPanel Node.js Selector (Phusion Passenger) and PM2.
if (!process.env.NODE_ENV) {
  process.env.NODE_ENV = 'production';
}

const fs = require('fs');
const path = require('path');

const serverBundle = path.join(__dirname, 'build', 'server.cjs');
if (!fs.existsSync(serverBundle)) {
  throw new Error(
    'Production bundle not found at build/server.cjs. Run "npm run build" before starting the application.'
  );
}

const serverModule = require(serverBundle);
module.exports = serverModule && serverModule.default ? serverModule.default : serverModule;
