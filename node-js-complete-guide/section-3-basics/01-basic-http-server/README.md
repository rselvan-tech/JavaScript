# Basic HTTP Server

## Lab Overview
Introduction to Node.js server-side programming using the built-in `http` module to create a basic web server.


## Prerequisites
- Node.js installed (v14 or higher recommended)
- Basic understanding of JavaScript

## Lab Objective
- Build a simple HTTP server listening on port 5000
- Log incoming request details (URL, method, headers)
- Set response headers and send HTML content
- Understand how Node.js keeps the server process running

## Demo Application structure

```
node-js-complete-guide/
└── section-3-basics/
    └── 01-basic-http-server/
        ├── src/
        │   └── app.js   //Main Application file
        └── README.md
```

## Demo Application Concepts

### 1. **HTTP Module**
- Built-in Node.js module for creating HTTP servers
- No external dependencies required
- Provides low-level server functionality

### 2. **Server Creation**
- `http.createServer()` creates a server instance
- Accepts a callback function (request handler) that executes on every incoming request
- Returns a server object

### 3. **Request Handler Callback**
- Receives two parameters: `req` (request) and `res` (response)
- **Request object (`req`)**: Contains information about the incoming HTTP request
  - `req.url`: The requested URL path
  - `req.method`: HTTP method (GET, POST, etc.)
  - `req.headers`: Request headers object
- **Response object (`res`)**: Used to send data back to the client

### 4. **Response Methods**
- `res.setHeader()`: Sets HTTP response headers
- `res.write()`: Writes data to the response stream (can be called multiple times)
- `res.end()`: Signals that the response is complete and ready to send

### 5. **Server Listening**
- `server.listen(port)`: Binds the server to a specific port
- Keeps the Node.js process running and listening for incoming requests

## Lab instructions

### Step 1: Running the Program
```bash
# Navigate to the program directory
cd node-js-complete-guide/section-3-basics/01-basic-http-server/src

# Run the server
node app.js
```

### Step 2: Testing the Server
1. Open your web browser
2. Navigate to: `http://localhost:5000`
3. You should see: "Hello from my first Back End node.js program"
4. Check the terminal to see logged request information (URL, method, headers)

### Step 3: Stopping the Server
- Press `Ctrl + C` in the terminal

## Learnings

### Key Takeaways
1. **Node.js is event-driven**: The server continuously listens for requests and executes callbacks when they arrive
2. **Request-Response cycle**: Every HTTP request must be paired with a response
3. **Streaming responses**: `res.write()` allows sending data in chunks before calling `res.end()`
4. **Server runs indefinitely**: Unlike client-side JavaScript, the Node.js process keeps running until manually stopped
5. **Console logging on server**: `console.log()` outputs to the terminal, not the browser console

### Troubleshooting
- Forgetting to call `res.end()` will leave the browser waiting indefinitely
- The server must be restarted after code changes (unless using nodemon)
- Port conflicts occur if another process is already using port 5000
