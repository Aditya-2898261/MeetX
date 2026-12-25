import { useParams } from "react-router-dom";

function Meeting() {

   const { roomId } = useParams();

    return <h1>MeetX Meeting Room id : {roomId}</h1>
}

export default Meeting;