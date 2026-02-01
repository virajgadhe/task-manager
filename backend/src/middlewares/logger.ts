import morgan from "morgan";
import winston from "winston";

const logger = winston.createLogger({
  level: "info",
  transports: [
    new winston.transports.Console({
      format: winston.format.simple()
    })
  ]
});

export const requestLogger = morgan(":method :url :status :response-time ms", {
  stream: {
    write: (message: string) => {
      logger.info(message.trim());
    }
  }
});
