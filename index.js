import express from "express";
import mongoose from "mongoose";
import bookRouter from "./routes/book_routes.js";
import dotenv from "dotenv";
dotenv.config();

const app = express();
const port = Number(process.env.PORT) || 3000;
const mongoUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/DB_CATALOGUE";

app.use(express.json());

app.get("/", (_req, resp) => {
  resp.send("Bienvenue dans notre API");
});

app.use("/api/books", bookRouter);

app.use((req, resp) => {
  resp.status(404).json({ message: `Route introuvable: ${req.method} ${req.originalUrl}` });
});

app.use((error, _req, resp, _next) => {
  if (error instanceof SyntaxError && "body" in error) {
    return resp.status(400).json({ message: "Le corps de la requête JSON est invalide" });
  }
  return resp.status(500).json({ message: "Erreur interne du serveur" });
});

try {
  await mongoose.connect(mongoUri);
  console.log("DB connected");
  app.listen(port, () => console.log(`Server is running on http://localhost:${port}`));
} catch (error) {
  console.error("Erreur MongoDB :", error.message);
  process.exitCode = 1;
}
