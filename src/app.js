const { read, jsonParse } = require('./api.js');

async function processData(logger = console) {
  try {
    const data = await read();
    const parsedData = await jsonParse(data);
    logger.log('Parsed data:', parsedData);
    return parsedData;
  } catch (error) {
    logger.error('Error:', error.message);
    throw error;
  }
}

module.exports = { processData };
