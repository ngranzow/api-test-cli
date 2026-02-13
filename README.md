# API Testing CLI Tool

A simple command-line tool for testing REST APIs built with TypeScript.

## Features

- 🚀 Easy-to-use CLI interface
- 📝 JSON-based test configuration
- ✅ Automatic status code validation
- 🎨 Colored output for better readability
- 📊 Test summary with pass/fail counts

## Installation

Clone the repository and install dependencies:
```bash
git clone 
cd api-test-cli
npm install
```

Build the project:
```bash
npm run build
```

## Usage

### Running Tests
```bash
npm start run 
```

Example:
```bash
npm start run tests.json
```

### Test File Format

Create a JSON file with your test configuration:
```json
{
  "baseUrl": "https://jsonplaceholder.typicode.com",
  "tests": [
    {
      "name": "Get a user",
      "method": "GET",
      "path": "/users/1",
      "expectedStatus": 200
    },
    {
      "name": "Get all posts",
      "method": "GET",
      "path": "/posts",
      "expectedStatus": 200
    }
  ]
}
```

### Test Configuration Options

- `baseUrl` (string): The base URL for all API requests
- `tests` (array): List of test cases
  - `name` (string): Descriptive name for the test
  - `method` (string): HTTP method (GET, POST, PUT, DELETE, etc.)
  - `path` (string): API endpoint path
  - `expectedStatus` (number): Expected HTTP status code

## Example Output
```
Reading tests from: tests.json

Base URL: https://jsonplaceholder.typicode.com
Running 2 tests...

Testing: Get a user
GET https://jsonplaceholder.typicode.com/users/1
✅ PASS - Status: 200

Testing: Get all posts
GET https://jsonplaceholder.typicode.com/posts
✅ PASS - Status: 200

========== SUMMARY ==========
Passed: 2
Failed: 0
Total: 2
```

## Project Structure
```
api-test-cli/
├── src/
│   └── index.ts          # Main CLI application
├── dist/                 # Compiled JavaScript (generated)
├── tests.json           # Example test file
├── package.json
├── tsconfig.json
└── README.md
```

## Development

### Building
```bash
npm run build
```

### Running in Development
```bash
npm start run 
```

## Technologies Used

- **TypeScript** - Type-safe JavaScript
- **Node.js** - Runtime environment
- **Commander** - CLI framework
- **Axios** - HTTP client
- **Chalk** - Terminal styling

## Future Enhancements

- [ ] Support for POST/PUT/DELETE with request bodies
- [ ] Response body validation
- [ ] Custom headers support
- [ ] Authentication (Bearer tokens, API keys)
- [ ] Response time assertions
- [ ] Multiple environment support
- [ ] HTML/JSON test reports

## License

MIT

## Author

Nate Granzow