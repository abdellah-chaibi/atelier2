import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/user.js";

function readCredentials(body) {
  const { userName, password } = body ?? {};
  if (typeof userName !== "string" || !userName.trim() ||
    typeof password !== "string" || !password.trim() ||
    Buffer.byteLength(password) > 72) {
    return null;
  }
  return { userName: userName.trim(), password };
}

export async function register(req, resp) {
  const credentials = readCredentials(req.body);
  if (!credentials) {
    return resp.status(400).json("Champs obligatoires ou invalides");
  }
  const { userName, password } = credentials;

  try {
    const existingUser = await User.findOne({
      userName: userName
    });

    if (existingUser) {
      return resp.status(409).json(
        "Utilisateur deja existant"
      );
    }

    const salt = await bcrypt.genSalt();

    const hashedPassword = await bcrypt.hash(
      password,
      salt
    );

    await User.create({
      userName: userName,
      password: hashedPassword,
      role: "USER"
    });

    return resp.status(201).json(
      "User bien enregistre"
    );

  } catch (error) {
    if (error.code === 11000) {
      return resp.status(409).json("Utilisateur deja existant");
    }
    return resp.status(500).json(
      "Erreur serveur"
    );
  }
}

export async function login(req, resp) {
  const credentials = readCredentials(req.body);
  if (!credentials) {
    return resp.status(400).json({ message: "Identifiants invalides" });
  }

  const secret = process.env.SECRET || process.env.JWT_SECRET;
  if (!secret) {
    return resp.status(500).json({ message: "JWT_SECRET doit être configuré sur le serveur" });
  }

  try {
    const user = await User.findOne({ userName: credentials.userName }).select("+password");
    if (!user || !(await bcrypt.compare(credentials.password, user.password))) {
      return resp.status(401).json({ message: "Identifiants incorrects" });
    }

    const token = jwt.sign({ username: user.userName, role: user.role }, secret, {
      algorithm: "HS256",
      subject: user.id,
      expiresIn: "1h",
    });
    return resp.json({ token, userid: user.id, role: user.role });
  } catch {
    return resp.status(500).json({ message: "Erreur interne du serveur" });
  }
}
