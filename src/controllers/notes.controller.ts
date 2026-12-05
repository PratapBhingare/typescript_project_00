import type { Request, Response } from "express";
import type { Note } from "../types/note.type.js";

export async function createNote(req: Request<{}, {}, Note>, res: Response) {
  const { content, title } = req.body;
}
