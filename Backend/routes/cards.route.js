
const express = require("express")
const cardModel = require("../models/card.model")

const cardRouter = express.Router();

cardRouter.post("/",async(req, res)=>{
    const {name, proffession, contact, email, website} = req.body;

    const card = await cardModel.create({
        name, proffession, contact, email, website
    })
    res.status(201).json({
        message : "Card created successfully",
        card
    })
})

cardRouter.get("/", async(req,res)=>{
    const cards = await cardModel.find()

    res.status(201).json({
        message : "Cards fetched successfully",
        cards
    })
})

cardRouter.delete("/:id", async(req, res)=>{
    const {id} = req.params;

    await cardModel.findByIdAndDelete(id)

    res.status(200).json({
        message : "Card deleted successfully"
    })
})

cardRouter.put("/:id",async(req,res)=>{
    const {id} = req.params;
    const {name, proffession, contact, email, website} = req.body;

    await cardModel.findByIdAndUpdate(id, {name, proffession, contact, email, website})

    res.status(200).json({
        message : "Card modified successfully"
    })
})

module.exports = cardRouter;