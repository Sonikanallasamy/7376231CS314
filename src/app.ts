import express from "express";
import { Log } from "./middleware/logger";

const app = express();

app.get("/", async (req, res) => {

  await Log(
    "backend",
    "info",
    "controller",
    "Home route accessed successfully"
  );

  res.send("Server Running");
});

app.get("/test", async (req, res) => {

  await Log(
    "backend",
    "error",
    "handler",
    "received string, expected bool"
  );

  await Log(
    "backend",
    "fatal",
    "db",
    "Critical database connection failure"
  );

  res.send("Logs Tested Successfully");
});

app.listen(3000, async () => {

  await Log(
    "backend",
    "info",
    "controller",
    "Server started successfully"
  );

  console.log("Server running on port 3000");
});