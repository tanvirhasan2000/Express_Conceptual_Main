import app from "./app";
import config from "./config"
import { initDatabase } from "./config/initDB";
// const Port = process.env.Port
const startServer =async ()=>{
    try{
        await initDatabase();
        
        app.listen(config.port,()=>{
     console.log(`Server is listening ..port: ${config.port}`)});
    }catch(error){
        console.error("Failled to Connect Server",error);
    }
    
    
}
startServer();
