const mongoose = require("mongoose");

async function ConnectmongoDb(url) {
console.log("mongo connected");
return mongoose.connect(url);
}

module.exports= {
    ConnectmongoDb,
    
};