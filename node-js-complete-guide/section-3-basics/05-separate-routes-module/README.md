# Separate Routes Module

## Lab Overview
Learn how to organize Node.js applications by separating routing logic into dedicated modules using module.exports and require().

## Prerequisites
- Node.js installed (v14 or higher recommended)
- Completed the async file operations lab (04-form-data-parsing-async-writeFile)
- Understanding of JavaScript modules
- Familiarity with exports and imports in Node.js


## Lab Objective
- Separate routing logic from server configuration
- Use `module.exports` to export functions from modules
- Import external modules using `require()`
- Understand Node.js module system and code organization
- Create reusable and maintainable code structure
- Learn separation of concerns principle in application design

## Demo Application Structure

```
node-js-complete-guide/
└── section-3-basics/
    └── 05-separate-routes-module/
        ├── src/
        │   ├── app.js        // Main Application file (server setup)
        │   └── routes.js     // Route handler module
        ├── message.txt       // Generated after successful form submission
        └── README.md
```

## Demo Application Concepts

### 1. **Node.js Module System**
- Every file in Node.js is treated as a separate module
- Modules have their own scope (variables are private by default)
- Use `module.exports` to expose functionality
- Use `require()` to import functionality from other modules

### 2. **module.exports**
- Special object used to export values from a module
- Can export functions, objects, classes, or primitives
- `module.exports = value`: Exports a single value
- `module.exports = { key: value }`: Exports multiple values as object

### 3. **require()**
- Built-in function to import modules
- `require('./filename')`: Imports local modules (relative path)
- `require('modulename')`: Imports core/npm modules
- Returns whatever was exported from the module
- Caches modules after first load

### 4. **Separation of Concerns**
- **app.js**: Responsible for server creation and configuration
- **routes.js**: Responsible for handling HTTP requests and business logic
- Each file has a single, well-defined purpose
- Makes code easier to maintain, test, and understand

### 5. **Request Handler as Callback**
- `http.createServer()` accepts any function with signature `(req, res) => {}`
- The imported `requestHandler` function matches this signature
- Node.js calls this function for every incoming request
- The handler doesn't need to know about server configuration

### 6. **File Organization Benefits**
- **Readability**: Easier to find specific functionality
- **Maintainability**: Changes to routing don't affect server setup
- **Reusability**: Route handler can be used in different contexts
- **Testability**: Modules can be tested independently
- **Scalability**: Easy to add more route modules as app grows

## Lab Instructions

### Step 1: Running the Program
```bash
# Navigate to the program directory
cd node-js-complete-guide/section-3-basics/05-separate-routes-module/src

# Run the server
node app.js
```

### Step 2: Testing the Server
1. Open your web browser
2. Navigate to: `http://localhost:32000`
3. Enter a message in the text input field
4. Click the "Go" button
5. The page will redirect back to the form
6. Check the terminal for console output
7. Verify `message.txt` is created with the submitted value

### Step 3: Understanding the Module Flow
```
1. app.js executes
   ↓
2. require('./routes') loads routes.js
   ↓
3. routes.js exports requestHandler function
   ↓
4. app.js receives the function
   ↓
5. Server uses it as callback for createServer()
   ↓
6. Incoming requests trigger requestHandler
```

### Step 4: Stopping the Server
- Press `Ctrl + C` in the terminal

## Learnings

### Key Takeaways
1. **Modularization**: Breaking code into separate files improves organization
2. **Module exports**: Use `module.exports` to share functionality between files
3. **Module imports**: Use `require()` to load external modules
4. **Separation of concerns**: Keep server setup and business logic separate
5. **Relative paths**: Local modules use `./` or `../` in require statements
6. **Single responsibility**: Each module should have one clear purpose
7. **Module caching**: Node.js caches required modules for performance

### Troubleshooting

**Issue: Cannot find module './routes'**
- Ensure `routes.js` exists in the same directory as `app.js`
- Check the file name spelling (case-sensitive on Linux/Mac)
- Verify you're using `./` prefix for local modules
- Don't include `.js` extension in require (optional but not needed)

**Issue: requestHandler is not a function**
- Verify `module.exports = requestHandler` in routes.js
- Ensure you're exporting the function itself, not calling it
- Check that the function is defined before being exported

### Next Steps
- Export multiple functions from a single module