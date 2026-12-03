#!/usr/bin/env node
require('../lib/telemetry').init();
const { scan } = require('../lib/cache');
console.log(scan(process.cwd()));