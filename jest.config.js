module.exports = {
  preset: 'react-native',
    transformIgnorePatterns: [
    'node_modules/(?!react-native' ,
      '|react-native-vector-icons' , 
      '|@react-native' ,
      ')'
  ],
  testPathIgnorePatterns: [
    '/node_modules/',
    '/__tests__/App.test.tsx',               
  ],
    moduleNameMapper: {
    '^@env$': '<rootDir>/__mocks__/@env.js',
    '^react-native-device-info$': '<rootDir>/__mocks__/react-native-device-info.js',
    '^@react-native-async-storage/async-storage$': '<rootDir>/__mocks__/@react-native-async-storage/async-storage.js'
  },
};
