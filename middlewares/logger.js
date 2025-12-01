const fs = require('node:fs')



exports.loggerMiddleware = function(req,res,next){
    const log = `\n[${Date.now()}] ${req.method} ${req.path}`;
    fs.appendFileSync(`log.txt`,log,'utf-8');
    next()
}


exports.customMiddleware = function(req,res,next){
    console.log('I am a custom middleware ');
    next()
}