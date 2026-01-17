# HTTP Server with Form Handling

## Lab Overview
Introduction to handling HTTP POST requests and form submissions in Node.js, including file system operations and HTTP redirects.

## Prerequisites
- Node.js installed (v14 or higher recommended)
- Basic understanding of HTTP methods (GET, POST)
- Familiarity with HTML forms
- Completed the basic HTTP server lab

## Lab Objective
- Build an HTTP server that handles both GET and POST requests
- Create and serve an HTML form to collect user input
- Process form submissions using different routes
- Implement file system operations to write data to disk
- Use HTTP redirects to navigate between pages
- Understand routing based on URL and HTTP methods

## Demo Application structure

```
node-js-complete-guide/
└── section-3-basics/
    └── 02-form-handling/
        ├── src/
        │   └── app.js   //Main Application file
        ├── message.txt  // Generated after form submission        
        └── README.md
```

## Demo Application Concepts

### 1. **File System (fs) Module**
- Built-in Node.js module for file operations
- `fs.writeFileSync()`: Synchronously writes data to a file
- Creates the file if it doesn't exist, overwrites if it does
- Blocks code execution until write completes

### 2. **Routing with URL and Method**
- Routes handled with conditional logic checking `req.url` and `req.method`
- Different responses based on the requested path
- Method-specific handling (GET vs POST)

### 3. **HTML Form Handling**
- Form with `action="/message"` sends data to specific route
- `method="POST"` determines the HTTP method used
- Input fields with `name` attribute for data identification

### 4. **HTTP Redirects**
- `res.statusCode = 302`: Temporary redirect status code
- `res.setHeader("Location", "/")`: Specifies redirect destination
- Common pattern: POST-Redirect-GET (PRG) to prevent form resubmission

### 5. **Request Flow**
- User visits `/` → Server sends HTML form
- User submits form → POST request to `/message`
- Server writes to file → Redirects back to `/`

## Lab Instructions

### Step 1: Running the Program
```bash
# Navigate to the program directory
cd node-js-complete-guide/section-3-basics/02-form-handling/src

# Run the server
node app.js
```

### Step 2: Testing the Server
1. Open your web browser
2. Navigate to: `http://localhost:32000`
3. You should see a form with a text input field and "Go" button
4. Enter some text in the input field
5. Click the "Go" button
6. The page should refresh (redirect back to `/`)
7. Check your project directory for a new file called `message.txt` containing "DUMMY"

### Step 3: Stopping the Server
- Press `Ctrl + C` in the terminal

## Learnings

### Key Takeaways
1. **Route handling**: Different URLs and HTTP methods require different server logic
2. **Form submission**: HTML forms trigger POST requests with form data in the request body
3. **File system operations**: Node.js can read/write files on the server's file system
4. **Redirect pattern**: After processing POST requests, redirect to prevent duplicate submissions
5. **Synchronous vs Asynchronous**: `writeFileSync()` blocks execution; asynchronous alternatives exist
6. **Return statements**: Using `return res.end()` prevents further code execution in the route handler

### Troubleshooting

**Issue: File not created**
- Check file permissions in the directory
- Verify the server has write access to the current directory
- Look for error messages in the terminal

**Issue: Form doesn't submit**
- Verify the button has `type="submit"` attribute
- Check that form has correct `action` and `method` attributes
- Ensure the POST route (`/message`) is correctly implemented

**Issue: Page shows "Cannot GET /message"**
- The `/message` route only accepts POST requests, not GET
- Don't try to navigate directly to `/message` in the browser


### Next Steps
- Parse actual form data from the request body instead of writing "DUMMY"
- Handle multiple form fields
- Add error handling for file operations
- Implement asynchronous file writing with `fs.writeFile()`
- Add a route to read and display the saved message