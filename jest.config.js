module.exports = {
    testEnvironment: 'node',
    modulePaths: ['<rootDir>/src'],
    moduleDirectories: ['node_modules', 'src'],
    transform: {
      '^.+\\.js$': 'babel-jest'
    }
  };
