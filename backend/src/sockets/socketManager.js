import {Server} from "socket.io";

export function connectToSocket(server){

    const io = new Server(server,{
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET","POST"]
    }
    });

    io.on("connection", (socket) => {
        console.log("Socket connected", socket.id);

        socket.on("disconnect", () => {
        console.log("Socket disconnected:", socket.id);
        });
    });

    return io;

    
};