import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";
import { HttpError } from "../lib/errors";
import { logger } from "../lib/logger";

//centralized error handling middleware for express 

export const errorHandler: ErrorRequestHandler = (err, req, res) => {
    let statusCode =500;
    let message = "Internal Server Error";
    let details :unknown= undefined;

    if(err instanceof HttpError){
        statusCode=err.statusCode;
        message=err.message;
        details=err.details;
    }else if(err instanceof ZodError) {
        statusCode=400;
        message="Validation Error";
        details=err.issues.map((issue)=>({path:issue.path.join("."), message:issue.message}));
    }
    logger.error(`${req.method} ${req.originalUrl} - ${statusCode} - ${message}`);

    res.status(statusCode).json({
        error:{
            message,
            details,
            statusCode
        }
    });
};
