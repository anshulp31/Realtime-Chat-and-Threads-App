import 'dotenv/config';
import { z } from 'zod';

// this ensures that all env variables are present and have correct types
const EnvScehema = z.object({
    PORT:z.string().default('5000'),
    DB_PORT:z.string().default("6450"),
    DB_HOST:z.string().default('localhost'),
    DB_NAME:z.string().default('realtime_chat_and_threads_app'),
    DB_PASSWORD:z.string().default('postgres'),
    DB_USER:z.string().default('postgres'),
})

// parse and validate env variables
const parsed=EnvScehema.safeParse(process.env);

//if parsing fails, exit the process with error
if(!parsed.success){
    process.exit(1);
}

//export the validated env variables
export const env=parsed.data;
