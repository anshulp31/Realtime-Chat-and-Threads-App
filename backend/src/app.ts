import express from 'express';
import helmet from 'helmet'
import cors from 'cors';
import { notFoundHandler } from './middleware/notFoundHandler';
import { errorHandler } from './middleware/errorHandler';
//here we're using express to create an app instance it's used to set up middleware routes and other configurations for our backend server

export function createApp() {
    const app=express();
    //helmet helps secure our app by setting various HTTP headers
    app.use(helmet());

    app.use(cors({
        origin: ['http://localhost:3000'],
        credentials: true,
    }));
    app.use(express.json());
     
    app.use(notFoundHandler);
    app.use(errorHandler);

    return app;
}