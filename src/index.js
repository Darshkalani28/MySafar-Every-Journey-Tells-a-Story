import express from "express";
import { error } from "console";
import app from "./app.js";
import connectDB from "./db/index.js";
import dotenv from "dotenv";

dotenv.config({ path: "./.env" });
// const app = express();

connectDB()
  .then(() => {
    app.listen(process.env.PORT || 8001, () => {
      console.log(
        `Server is running at port: http://localhost:${process.env.PORT}`,
      );
    });
    app.on("error", () => {
      console.error("Error: ", error);
    });
  })
  .catch((err) => {
    console.log("MONGO DB connection failed !!", err);
  });
