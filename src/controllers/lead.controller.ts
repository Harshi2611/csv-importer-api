import { NextFunction, Request, Response } from "express";
import {
  importCSVService,
  previewCSV as previewCSVService,
} from "../services/lead.service";

export const importCSV = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await importCSVService(req.body.uploadId);

    return res.json(result);
  } catch (error) {
    next(error);
  }
};
export const previewCSV = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "CSV file is required.",
      });
    }

    const result = await previewCSVService(req.file.filename);

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to preview CSV.",
    });
  }
};
