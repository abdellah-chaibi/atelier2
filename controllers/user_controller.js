import bcrypt from "bcryptjs";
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
    return resp.status(400).json({
      message: "Nom d'utilisateur et mot de passe requis (72 octets maximum pour le mot de passe)",
    });
  }

  try {
    const password = await bcrypt.hash(credentials.password, 10);
    const user = await User.create({ userName: credentials.userName, password });
    return resp.status(201).json({ userid: user.id, userName: user.userName, role: user.role });
  } catch (error) {
    if (error.code === 11000) {
      return resp.status(409).json({ message: "Ce nom d'utilisateur est déjà utilisé" });
    }
    return resp.status(500).json({ message: "Erreur interne du serveur" });
  }
}

export async function login(req, resp) {
  const credentials = readCredentials(req.body);
  if (!credentials) {
    return resp.status(400).json({ message: "Identifiants invalides" });
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    return resp.status(500).json({ message: "JWT_SECRET doit être configuré sur le serveur" });
  }

  try {
    const user = await User.findOne({ userName: credentials.userName }).select("+password");
    if (!user || !(await bcrypt.compare(credentials.password, user.password))) {
      return resp.status(401).json({ message: "Identifiants incorrects" });
    }

    const token = jwt.sign({ role: user.role }, secret, { subject: user.id, expiresIn: "1h" });
    return resp.json({ token, userid: user.id, role: user.role });
  } catch {
    return resp.status(500).json({ message: "Erreur interne du serveur" });
  }
}
