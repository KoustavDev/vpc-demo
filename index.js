import express from "express";
import cors from "cors";
import dotenv from "dotenv";

const app = express();

app.use(
  cors({
    origin: "*", // A better CORS origin for public-facing APIs
  })
);

dotenv.config({ path: "./.env" });

app.use(express.json({ limit: "16kb" }));

app.get("/", (req, res) => {
  res.status(200).json({ message: "Hello from VPC on docker!" });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    message: "I am healthy!",
  });
});

app.get("/env", (req, res) => {
  res.status(200).json({
    message: `The ENV is ${process.env.ENV}`,
  });
});

app.post("/post", (req, res) => {
  const { message } = req.body;
  res.status(200).json({ message: `Your message is ${message}` });
});

app.listen(8000, () => {
  console.log(`Server is running on port 8000`);
});
// ssh ubuntu@210.79.129.25
// sudo chmod 600 /etc/ssl/certs/cloudflare.crt
// sudo chown root:root /etc/ssl/private/cloudflare.key
