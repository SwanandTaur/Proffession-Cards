
const mongoose = require("mongoose")

const cardSchema = new mongoose.Schema({
    name : String,
    proffession : String,
    contact : Number,
    email : String,
    website : String
})

const cardModel = mongoose.model("cards", cardSchema)

module.exports = cardModel;