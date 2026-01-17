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
        const body=[];
        req.on('data',(chunk)=>{
            console.log(chunk);
            body.push(chunk);
        });
        req.on('end',()=>{
            const parsedBody= Buffer.concat(body).toString();
            console.log(parsedBody);
            fs.writeFileSync('message.txt',parsedBody);
            res.statusCode=302;
            res.setHeader("Location","/");
            return res.end();
        });
    }
});

server.listen(32000);