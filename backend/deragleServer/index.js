import express from "express";
import cors from "cors";

import pulseRoute from "./routes/pulseRoutes.js";
import homeRoute from "./routes/homeRoutes.js";
import reviewRoute from "./routes/reviewRoutes.js";
import studyRoute from "./routes/studyRoutes.js";

const app = express();

app.use(cors());

app.use(express.json());

const PORT = 8000;

app.get("/", (req, res) => {
  console.log("route root hit");
  return res.send("welcome to Deragle server");
});

app.use("/pulse", pulseRoute);
app.use("/home", homeRoute);
app.use("/review", reviewRoute);
app.use("/study", studyRoute);


app.listen(PORT,"0.0.0.0", () => console.log("Deragle server started"));