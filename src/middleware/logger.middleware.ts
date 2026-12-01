import type { NextFunction, Request, Response } from "express";
import fs from "fs";

const logger = (req: Request, res: Response, next: NextFunction) => {
  fs.writeFileSync(
    "em_logger.txt",
    `\n ${new Date().toISOString()} ${req.method} ${req.url}\n`,
    { flag: "a" }
  );
  next();
}


export default logger;