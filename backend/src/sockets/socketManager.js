import {Server} from "socket.io";
import {createRoom} from "./roomManager.js";

export function connectToSocket(server){

    const io = new Server(server,{
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET","POST"]
    }
    });

    io.on("connection", (socket) => {
        console.log("Socket connected", socket.id);

        socket.on("create-room", async () => {
            try{
                const roomId = createRoom(socket.id);
                await socket.join(roomId);
                socket.emit("room-created", {roomId});
                console.log("Room created:", roomId);
            }catch(error){
                console.error("Room creation failed:", error);
                socket.emit("room-error", {
                    message: "Unable to create room"
                });
            }
        });

        socket.on("disconnect", () => {
        console.log("Socket disconnected:", socket.id);
        });
    });

    return io;

    
};