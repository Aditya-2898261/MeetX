import {useEffect} from "react";
import { useNavigate } from "react-router-dom";
import socket from "../services/socket";


function Home() {

    const navigate = useNavigate();

    const handleCreateRoom = () => {
      socket.emit("create-room");
    }


    useEffect(() => {
       const handleRoomCreated = ({roomId}) => {
          navigate(`/meeting/${roomId}`);
        };

      socket.on("room-created", handleRoomCreated);

      return () => {
        socket.off("room-created", handleRoomCreated);
      }
    },[navigate]);

    return (
     <>
       <h1>MeetX Home Page</h1>
       <button onClick={handleCreateRoom}>
        Create Room
       </button>
     </>
    );
}

export default Home;