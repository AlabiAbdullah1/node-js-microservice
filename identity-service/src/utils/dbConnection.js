const mongoose= require("mongoose");
const logger = require("./logger");

const dbConnection= async () => {
    try{
        await mongoose.connect(process.env.MONGODB_URI);
       logger.info("Connected to mongodb");
    }catch(e){
        logger.error("Mongo connection error", e);
        process.exit(1);
    }}

module.exports= dbConnection;