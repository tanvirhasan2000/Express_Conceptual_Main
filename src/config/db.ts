import config  from "./index";
import pg from "pg"
const {Pool}=pg;

export const pool = new Pool({
    connectionString:config.connectionString
});
