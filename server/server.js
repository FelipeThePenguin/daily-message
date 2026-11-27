import express from 'express';
import cors from 'cors';
import quoteRouter from "./routes/quotes.js";

const app = express();

app.use(cors({
 origin: ['http://localhost:3000']
}));
app.use(express.json());
app.use("/api/quotes", quoteRouter);
app.use(express.static("dist"));


app.listen(3000, () => {
 console.log("The server is running");
});