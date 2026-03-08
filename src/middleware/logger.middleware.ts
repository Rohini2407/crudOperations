import { Request, Response, NextFunction } from 'express';

export function LoggerMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  console.log('METHOD:', req.method);
  console.log('URL:', req.originalUrl);
  console.log('TIME:', new Date());

  next();
}
