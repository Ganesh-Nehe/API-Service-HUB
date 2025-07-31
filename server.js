import dotenv from "dotenv";
import http from "http";
import { app } from "./src/app.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

server.listen(PORT, () => {
  console.log(`API Service HUB running on port ${PORT}`);
});