import { Router } from "express";
import {
  createNoteController,
  getAllNotesController,
  getNoteController,
} from "../controllers/notes.controller.js";
import { asyncHandler } from "../utils/errors.util.js";

const router = Router();

router.post("/", asyncHandler(createNoteController));
router.get("/", asyncHandler(getAllNotesController));
router.get("/:id", asyncHandler(getNoteController));

export default router;
