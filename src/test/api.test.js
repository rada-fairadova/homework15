const { read, jsonParse } = require('../api.js');
const { processData } = require('../app.js');

jest.mock('../api.js', () => ({
  read: jest.fn(),
  jsonParse: jest.fn()
}));

describe('processData', () => {
  let mockLogger;

  beforeEach(() => {
    mockLogger = {
      log: jest.fn(),
      error: jest.fn()
    };
    jest.clearAllMocks();
  });

  test('successfully processes data', async () => {
    read.mockResolvedValue('{"name":"Alice","age":25}');
    jsonParse.mockResolvedValue({ name: 'Alice', age: 25 });

    const result = await processData(mockLogger);
    
    expect(result).toEqual({ name: 'Alice', age: 25 });
    
    expect(read).toHaveBeenCalledTimes(1);
    expect(jsonParse).toHaveBeenCalledTimes(1);
    expect(jsonParse).toHaveBeenCalledWith('{"name":"Alice","age":25}');
    
    expect(mockLogger.log).toHaveBeenCalledWith('Parsed data:', { name: 'Alice', age: 25 });
    expect(mockLogger.error).not.toHaveBeenCalled();
  });

  test('handles read errors', async () => {
    const error = new Error('Read failed');
    read.mockRejectedValue(error);

    await expect(processData(mockLogger)).rejects.toThrow('Read failed');
    
    expect(read).toHaveBeenCalledTimes(1);
    expect(jsonParse).not.toHaveBeenCalled();
    expect(mockLogger.error).toHaveBeenCalledWith('Error:', 'Read failed');
  });

  test('handles parse errors', async () => {
    read.mockResolvedValue('invalid json');
    const error = new Error('Parse failed');
    jsonParse.mockRejectedValue(error);

    await expect(processData(mockLogger)).rejects.toThrow('Parse failed');
    
    expect(read).toHaveBeenCalledTimes(1);
    expect(jsonParse).toHaveBeenCalledTimes(1);
    expect(mockLogger.error).toHaveBeenCalledWith('Error:', 'Parse failed');
  });

  test('uses default console logger when none provided', async () => {
    const originalConsole = global.console;
    global.console = { log: jest.fn(), error: jest.fn() };

    read.mockResolvedValue('{"name":"Bob"}');
    jsonParse.mockResolvedValue({ name: 'Bob' });

    await processData();
    
    expect(console.log).toHaveBeenCalledWith('Parsed data:', { name: 'Bob' });
    
    global.console = originalConsole;
  });
});

describe('api.js functions', () => {
  jest.unmock('../api.js');
  const { read, jsonParse } = jest.requireActual('../api.js');

  test('read resolves with data', async () => {
    await expect(read()).resolves.toMatch(/{"name":/);
  }, 200);

  test('jsonParse resolves with valid json', async () => {
    await expect(jsonParse('{"valid":true}')).resolves.toEqual({ valid: true });
  });

  test('jsonParse rejects with invalid json', async () => {
    await expect(jsonParse('invalid')).rejects.toThrow('Invalid JSON');
  });
});