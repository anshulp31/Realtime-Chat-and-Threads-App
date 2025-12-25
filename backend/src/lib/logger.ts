import winston from "winston";


// Create a logger instance with specified configurations for logging messages we're using winston library it's a popular logging library for Node.js applications.

export const logger = winston.createLogger({
    level:'info',
    format:winston.format.combine(
        winston.format.timestamp(),
        winston.format.printf((info)=>{
            return `${info.timestamp}-> [${info.level.toUpperCase()}] ${info.message}`
        })
    ),
    transports:[new winston.transports.Console()],
})