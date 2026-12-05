import type { Response } from "express";

export function sendResponse(
  res: Response,
  statusCode: number,
  messege: string,
  data?: unknown
) {
  res.status(statusCode).json({
    messege,
    data: data ?? null,
  });
}
