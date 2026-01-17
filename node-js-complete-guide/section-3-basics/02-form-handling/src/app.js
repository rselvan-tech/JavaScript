const http=require('http');
const fs=require('fs');

const server=http.createServer((req,res)=>{

    if(req.url === "/"){
        res.write('<html>');
        res.write('<head><title>Enter Message</title></head>');
        res.write('<body><form action="/message" method="POST"><input type="text" name="message"><button type="submit">Go</button> </form></body>');
        res.write("</html>");
        return res.end();
    } else if ( req.url === "/message" && req.method==="POST"){
        fs.writeFileSync('message.txt',"DUMMY");
        res.statusCode=302;
        res.setHeader("Location","/");
        return res.end();
    }
});

server.listen(32000);