import mongoose from "mongoose";
import Book from "../models/Book.js";

function sendDatabaseError(resp, error) {
  if (error.name === "ValidationError" || error.name === "CastError") {
    return resp.status(400).json({ message: error.message });
  }

  return resp.status(500).json({ message: "Erreur interne du serveur" });
}

export async function getAllBooks(req, resp) {
  try {
    const books = await Book.find().populate("category").sort({ createdAt: -1 });
    return resp.json(books);
  } catch (error) {
    return sendDatabaseError(resp, error);
  }
}

export async function getBookById(req, resp) {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return resp.status(400).json({ message: "Identifiant invalide" });
  }

  try {
    const book = await Book.findById(id);
    if (!book) {
      return resp.status(404).json({ message: "Livre introuvable" });
    }
    return resp.json(book);
  } catch (error) {
    return sendDatabaseError(resp, error);
  }
}

export async function addBook(req, resp) {
  try {
    const book = await Book.create(req.body);
    return resp.status(201).json(book);
  } catch (error) {
    return sendDatabaseError(resp, error);
  }
}

export async function updateBook(req, resp) {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return resp.status(400).json({ message: "Identifiant invalide" });
  }

  try {
    const book = await Book.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
      overwrite: false,
    });
    if (!book) {
      return resp.status(404).json({ message: "Livre introuvable" });
    }
    return resp.json(book);
  } catch (error) {
    return sendDatabaseError(resp, error);
  }
}

export async function deleteBook(req, resp) {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return resp.status(400).json({ message: "Identifiant invalide" });
  }

  try {
    const book = await Book.findByIdAndDelete(id);
    if (!book) {
      return resp.status(404).json({ message: "Livre introuvable" });
    }
    return resp.json({ message: "Livre bien supprimé", book });
  } catch (error) {
    return sendDatabaseError(resp, error);
  }
}
