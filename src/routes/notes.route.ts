import { Router } from "express";
import {
  createNoteController,
  getAllNotesController,
  getNoteController,
} from "../controllers/notes.controller.js";

const router = Router();

router.post("/", createNoteController);
router.get("/", getAllNotesController);
router.get("/:id", getNoteController);

export default router;
