import express from "express";
import cors from "cors";

import routes from "./routes/index.js";

import {
  errorHandler
} from "./lib/middleware/errorHandler.js";

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api", routes);

app.get("/", (req, res) => {
  res.send("Smart Agriculture API");
});


app.use(
  errorHandler
);

export default app;