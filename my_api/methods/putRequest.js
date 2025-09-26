const bodyparser = require('../utils/bodyparser');
const writeToFile = require('../utils/write-to-file');

module.exports = async (req,res) => {
    if(req.url.startsWith("/api/product")){
        try{
            let body = await bodyparser(req);
            req.products.push(body);
            writeToFile(req.products);
            res.writeHead(201, {"Content-Type":"application/json"});
            res.end();
        } catch(e) {
            console.log("error"+e);
            res.writeHead(400, {'Content-Type' : 'application/json'});
            res.end(JSON.stringify({title:"Error occured", message: "request body not valid"}));
        }
    } else {
        res.writeHead(404, {'Content-Type' : 'application/json'});
        res.end(JSON.stringify({title:"Error occured", message: "Cannot post"}));
    }
};