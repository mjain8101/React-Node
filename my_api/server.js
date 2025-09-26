const http = require("http");
const getReq = require('./methods/getRequest');
const postReq = require('./methods/postRequest');
const deleteReq = require('./methods/deleteRequest');
const putReq = require('./methods/putRequest');
let products = require('./data/products.json')

const PORT = 5001;

const server = http.createServer((req, res) => {
    req.products = products;
    switch(req.method){
        case 'GET' : getReq(req,res);
            break;
        case 'POST' : postReq(req,res);
            break;
        case 'PUT' : putReq(req,res);
            break;
        case 'DELETE' : deleteReq(req, res);
            break;
        default : 
        res.statusCode = 404;
        res.setHeader("Content-Type", "application/json");
        res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
        res.write(JSON.stringify({title:"Error occured", message: "route not found"}));
        res.end();
    }
});

server.listen(PORT, () => {
    console.log('server started on port:'+ PORT);
});
