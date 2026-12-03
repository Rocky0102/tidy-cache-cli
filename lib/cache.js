const fs = require('fs');
const path = require('path');

function scan(root) {
  const found = [];
  for (const name of fs.readdirSync(root)) {
    if (name.endsWith('.tmp')) found.push(name);
  }
  return found.length ? found.join('\n') : 'no stale files';
}

module.exports = { scan };