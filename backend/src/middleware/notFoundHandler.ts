import { Request, Response, NextFunction } from 'express';
import { NotFoundError } from '../lib/errors.js';

export function notFoundHandler(req : Request, res : Response, _next : NextFunction){
    _next(new NotFoundError("Route Not Found"));
}
