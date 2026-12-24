import { body, validationResult } from 'express-validator';
import type { Request, Response, NextFunction } from "express";

const validateTask = [
  body('task')
    .trim()
    .escape()
    .notEmpty().withMessage('Task cannot be empty'),
  (req: Request, res: Response, next: NextFunction): void => {
    const errors = validationResult(req);
    if (!errors.isEmpty()){
      res.status(400).json({ errors: errors.array() });
      return;
    } 
    next();
  }
];

export default validateTask;