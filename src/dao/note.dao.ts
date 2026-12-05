import noteModel from "../models/notes.model.js";
import type NoteModel from "../models/notes.model.js";
import type { Note, NoteDocument } from "../types/note.type.js";

class NoteDAO {
  private noteModel: typeof NoteModel;

  async createNote(note: Note): Promise<NoteDocument> {
    const newnote = await this.noteModel.create(note);
    return newnote;
  }

  constructor(noteModel: typeof NoteModel) {
    this.noteModel = noteModel;
  }
}

const noteDaoInstance = new NoteDAO(noteModel);

export default noteDaoInstance;
