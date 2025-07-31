import express from "express";
import bodyParser from "body-parser";
import cors from "cors";

export const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Welcome to API Service HUB");
});