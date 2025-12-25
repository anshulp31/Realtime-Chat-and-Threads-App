import { Pool, QueryResult, QueryResultRow } from "pg";
import { env } from "../config/env";
import { logger } from "../lib/logger";

// pool is used to connect to the database using the env variables defined in env.ts file
// connect to the pg database
export const pool =new Pool({
    host : env.DB_HOST,
    port : Number(env.DB_PORT),
    database : env.DB_NAME,
    user : env.DB_USER,
    password : env.DB_PASSWORD,
})

// created a query async function to execute queries against the database

export async function query<T extends QueryResultRow=QueryResultRow>(
    text:string,
    params?:unknown[]
):Promise<QueryResult<T>>{
    const result = await pool.query<T>(text, params as any[]);
    return result;
}

//Check if database connection is successful
export const assertDatabaseConnection = async () => {
    try {
        await query('SELECT 1'); 
        logger.info("Connected to the database successfully");
    } catch (error) {
        console.error("Failed to connect to the database", error);
        process.exit(1);
    }
};