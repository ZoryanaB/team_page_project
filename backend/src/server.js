import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

app.get("/api/our-team", (req, res) => {
    res.status(200).send();
}) 

app.listen(PORT, () => { console.log("Server started on PORT:", PORT); });
