import {randomUUID} from "node:crypto";

const rooms = new Map();

export function createRoom(socketId){
    const roomId = randomUUID();   

    rooms.set(roomId, {
        participants: [socketId]
    });

    return roomId;
}