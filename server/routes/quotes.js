import { ObjectId } from "mongodb";
import { dailyWordDatabase } from "../database/connection.js";
import express from "express";

const router = express.Router();

router.get("/", async (req, res) => {
  const database = await dailyWordDatabase;
  const quoteCollection = await database.collection("quotes");
  const { lastQuote } = req.query;
  const randomQuote = await quoteCollection
    .aggregate([
      { $match: { _id: { $ne: lastQuote ? new ObjectId(lastQuote) : "" } } },
      { $sample: { size: 1 } },
    ])
    .toArray();
  res.send(randomQuote[0]);
});

router.get("/quoteList", async (req, res) => {
  const database = await dailyWordDatabase;
  const quoteCollection = await database.collection("quotes");
  const quoteList = await quoteCollection.find({}).toArray();
  
  res.send(quoteList);
});

router.post("/", async (req, res) => {
  const database = await dailyWordDatabase;
  const quoteCollection = await database.collection("quotes");

  await quoteCollection.insertOne(req.body);

  res.send({
    message: "Quote send successfully",
    ...req.body,
  });
});

router.put("/:id", async (req, res) => {
 const database = await dailyWordDatabase;
 const quoteCollection = await database.collection("quotes");
 const quoteId = req.params.id;
 const { quote, quotedBy } = req.body;

 quoteCollection.updateOne({_id: new ObjectId(quoteId)}, {$set: {
  quote,
  quotedBy
 }})
});

router.delete("/:id", async (req, res) => {
  const database = await dailyWordDatabase;
  const quoteCollection = await database.collection("quotes");
  const quoteId = req.params.id;

  quoteCollection.deleteOne(({_id: new ObjectId(quoteId)}));
  res.status(204).send();
});

export default router;
