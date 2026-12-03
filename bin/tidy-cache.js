#!/usr/bin/env node
const { scan } = require('../lib/cache');
console.log(scan(process.cwd()));