// Middleware: logs a message for every incoming request
const logger = (req, res, next) => {
  console.log('Request Received');
  next();
};

module.exports = logger;
