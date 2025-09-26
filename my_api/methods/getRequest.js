module.exports = (req,res) => {
    let baseUrl = "/api/products";
    let queryParam = req.url.substring(baseUrl.length+1, req.url.length).split('=');
    if(req.url.startsWith(baseUrl)) {
        if(queryParam.length > 1){
            let filteredData  = '', statusCode = 200;
            switch (queryParam[0].toLowerCase()) {
                case 'id' : filteredData = req.products.filter((item) => item['id'].toString() === queryParam[1]);
                break;
                case 'category' : filteredData = req.products.filter((item) => item['category'] === queryParam[1]);
                break;
                default : statusCode = 400, filteredData = {title:"Error occured", message: "search not found"};
            }
            res.statusCode = statusCode;
            res.setHeader('Content-Type','application/json');
            res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
            res.write(JSON.stringify(filteredData));
            res.end();
        } else {
            res.statusCode = 200;
            res.setHeader('Content-Type','application/json');
            res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
            res.write(JSON.stringify(req.products));
            res.end();
        }
    } else {
        res.writeHead(404, {'Content-Type' : 'application/json'});
        res.end(JSON.stringify({title:"Error occured", message: "route not found"}));
    }
};