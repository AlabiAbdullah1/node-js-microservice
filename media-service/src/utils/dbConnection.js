const mongoose = require("mongoose");
const logger = require("./logger");

const connectToDB = async () => {

    mongoose.connect(process.env.MONGODB_URI).
    then(() => logger.info("Connected to mongodb"))
    .catch((e) => logger.error("Mongo connection error", e));


}

module.exports = { connectToDB };