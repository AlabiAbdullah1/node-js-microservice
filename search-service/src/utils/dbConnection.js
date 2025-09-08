const mongoose= require("mongoose");
const logger= require("./logger");

const connectToDB= async()=>{
    mongoose.connect(process.env.MONGO_URL)
    .then(()=> logger.info("Database Connected successfully"))
    .catch((err)=> logger.error("Dayabase connection error", err)); 
}

module.exports= {connectToDB};
