export const successResponse = (res, data, message = 'Operation successful') => {
  return res.status(200).json({
    message,
    data
  });
};

export const errorResponse = (res, message = 'An error occurred', statusCode = 500) => {
  return res.status(statusCode).json({
    error: message
  });
};