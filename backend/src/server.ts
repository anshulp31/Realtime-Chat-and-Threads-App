import { assertDatabaseConnection} from "./db/db";
import { logger } from "./lib/logger";
import { createApp } from "./app";
import http from 'node:http'
import { env } from "./config/env";



async function boostrap() {
    try {
        // Initialize server components here
        logger.info("Server bootstrap started.");
        await assertDatabaseConnection();

        const app = createApp();
        const server= http.createServer(app);

        const port = Number(env.PORT) || 5000;

        server.listen(port, () => {
            logger.info(`Server is running on port: ${port}`);
        });        
    } catch (error) {
        logger.error("Error during server bootstrap:", error);
        process.exit(1);
    }
}

boostrap();