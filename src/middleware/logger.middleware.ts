import type { NextFunction, Request, Response } from "express";
import fs from "fs";

const logger = (
  req: Request,
  res: Response,
  next: NextFunction,
  message?: string,
) => {
  fs.writeFileSync(
    'em_logger.txt',
    `\n ${new Date().toISOString()} ${req.method} ${req.url} ${message || ''}\n`,
    { flag: 'a' },
  );
  next();
};


export default logger;