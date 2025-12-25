//common error class for HTTP errors

export class HttpError extends Error {
    statusCode: number;
    details?: unknown;
    constructor(statusCode: number, message: string, details?: unknown) {
        super(message);
        this.statusCode = statusCode;
        this.details = details;
    }
}

export class NotFoundError extends HttpError {
    constructor(message="Not Found"){
        super(404,message)
    }
}

export class BadRequestError extends HttpError{
    constructor(message="Bad Request", details?:unknown){
        super(400,message,details);
    }
}

export class UnauthorizedError extends HttpError{
    constructor(message="Unauthorized Error"){
        super(400, message);
    }
}

export class ForbiddenError extends HttpError{
    constructor(message="ForbiddenError Error"){
        super(403, message);
    }
}