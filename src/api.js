async function read() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve('{"name": "John", "age": 30}');
      }, 100);
    });
  }
  
  async function jsonParse(data) {
    return new Promise((resolve, reject) => {
      try {
        const result = JSON.parse(data);
        setTimeout(() => resolve(result), 50);
      } catch (err) {
        reject(new Error('Invalid JSON'));
      }
    });
  }
  
  module.exports = { read, jsonParse };
