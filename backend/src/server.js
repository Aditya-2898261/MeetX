import "dotenv/config";
import { createServer } from "node:http";
import app from "./app.js";
import connectDB from "./config/db.js";
import { connectToSocket } from "./sockets/socketManager.js";

const server = createServer(app);
const io = connectToSocket(server);

const startServer = async () => {
    try{
        await connectDB();

        const PORT = process.env.PORT || 8000;

        server.listen(PORT, () => {
            console.log(`MeetX server running on port ${PORT}`);
        });
    }catch(error){
        console.error("Failed to start MeetX:", error.message);
        process.exit(1);
    }
};

startServer();