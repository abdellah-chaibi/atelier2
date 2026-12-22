import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import bookRouter from "./routes/book_routes.js";
import categoryRouter from "./routes/Category_routes.js";
import userRouter from "./routes/user_routes.js";
import dotenv from "dotenv";
dotenv.config();

const app = express();
const port = Number(process.env.PORT) || 3000;
const mongoUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/DB_CATALOGUE";

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.get("/", (_req, resp) => {
  resp.send("Bienvenue dans notre API");
});

app.use("/api/books", bookRouter);
app.use("/api/categories", categoryRouter);
app.use("/api/users", userRouter);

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
  await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 });
  console.log("DB connected");
  app.listen(port, async (error) => {
    if (!error) {
      console.log(`Server is running on http://localhost:${port}`);
      return;
    }

    if (error.code === "EADDRINUSE") {
      console.error(`Le port ${port} est déjà utilisé. Arrêtez l'ancien serveur ou modifiez PORT dans .env.`);
    } else {
      console.error("Erreur de démarrage HTTP :", error.message);
    }
    process.exitCode = 1;
    await mongoose.disconnect();
  });
} catch (error) {
  console.error("Erreur MongoDB :", error.message);
  process.exitCode = 1;
}
