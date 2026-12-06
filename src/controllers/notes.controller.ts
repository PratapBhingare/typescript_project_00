import type { Request, Response } from "express";
import type { Note } from "../types/note.type.js";
import noteDao from "../dao/note.dao.js";
import { sendResponse } from "../utils/response.util.js";

export async function createNoteController(
  req: Request<{}, {}, Note>,
  res: Response
) {
  const { content, title } = req.body;

  const note = await noteDao.createNote({ content, title });

  sendResponse(res, 201, "Note created successfully", note);

  return;
}

export async function getNoteController(
  req: Request<{ id: string }, {}, {}>,
  res: Response
) {
  const { id } = req.params;

  const note = await noteDao.getnote(id);

  if (!note) {
    sendResponse(res, 404, "Note not found");
    return;
  }

  sendResponse(res, 200, "Got the note", note);

  return;
}

export async function getAllNotesController(
  req: Request,
  res: Response
) {
  const notes = await noteDao.listNotes();

  sendResponse(res, 200, "Got all notes", notes);

  return;
}
