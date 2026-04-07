import express from "express";
import { runTask } from "./orchestrator";

const app = express();
app.use(express.json());

app.post("/run-task", async (req, res) => {
  try {

    console.log("Request",req.body)

    const { input } = req.body;

    const result = await runTask(input);

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});