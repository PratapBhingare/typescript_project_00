import type { Request, Response } from "express";
import type { Note } from "../types/note.type.js";
import noteDao from "../dao/note.dao.js";
import { sendResponse } from "../utils/response.util.js";

export async function createNote(req: Request<{}, {}, Note>, res: Response) {
  const { content, title } = req.body;

  const note = await noteDao.createNote({ content, title });

  sendResponse(res, 201, "Note created successfully", note);

  return;
}
