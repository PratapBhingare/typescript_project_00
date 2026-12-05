import noteModel from "../models/notes.model.js";
import type NoteModel from "../models/notes.model.js";
import type { Note, NoteDocument } from "../types/note.type.js";

class NoteDAO {
  private noteModel: typeof NoteModel;

  constructor(noteModel: typeof NoteModel) {
    this.noteModel = noteModel;
  }

  async createNote(note: Note): Promise<NoteDocument> {
    const newnote = await this.noteModel.create(note);
    return newnote;
  }

  async getnote(id: String): Promise<NoteDocument | null> {
    const note = await this.noteModel.findById(id);
    return note;
  }

  async listNotes(): Promise<NoteDocument[]> {
    const notes = await this.noteModel.find();
    return notes;
  }
  
}

const noteDaoInstance = new NoteDAO(noteModel);

export default noteDaoInstance;
