import type { Request, Response, NextFunction } from "express";
import { sendResponse } from "./response.util.js";

export function asyncHandler<T = Record<string, unknown>>(
  controller: (
    req: Request<T>,
    res: Response,
    next: NextFunction
  ) => Promise<void>
) {
  return (req: Request<T>, res: Response, next: NextFunction) => {
    try {
      controller(req, res, next);
    } catch (error) {
      sendResponse(res, 500, "internal server error");
    }
  };
}
