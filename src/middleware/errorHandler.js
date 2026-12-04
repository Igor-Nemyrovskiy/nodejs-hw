import { HttpError } from 'http-errors';
import multer from 'multer';

export const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({
      message: 'File too large',
    });
  }

  const isHttpError = err instanceof HttpError;
  const status = isHttpError ? err.status : 500;
  const message =
    isHttpError && err.expose ? err.message : 'Internal Server Error';

  res.status(status).json({
    message,
  });
};
