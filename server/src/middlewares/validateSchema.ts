import { Request, Response, NextFunction } from "express";
import  { ZodSchema } from "zod";

export const validateSchema = (schema: ZodSchema<any>) => (req: Request, res: Response, next: NextFunction) => {
  try {
    schema.parse(req.body);
    next();
  } catch (error: any) {
    res.status(400).json({ errors: error.errors });
  }
};
