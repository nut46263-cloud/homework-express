const fs = require('fs').promises;

async function buildRobot() {
  try {
    const parts = await Promise.all([
      fs.readFile('head.txt', 'utf8'),
      fs.readFile('body.txt', 'utf8'),
      fs.readFile('leg.txt', 'utf8'),
      fs.readFile('feet.txt', 'utf8')
    ]);

    const result = parts.join('\n');
    await fs.writeFile('robot.txt', result, 'utf8');
    console.log('write file success');
  } catch (err) {
    console.error('Error writing robot.txt:', err.message);
  }
}

if (require.main === module) {
  buildRobot();
}

module.exports = { buildRobot };
