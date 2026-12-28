import useLocalMedia from "../hooks/useLocalMedia.js";
import { useEffect } from "react";
import { useParams } from "react-router-dom";

function Meeting() {

   const { roomId } = useParams();

   const {
    streamRef,
    isLoading,
    error,
    startMedia,
    stopMedia
   } = useLocalMedia();


   useEffect( () => {
    startMedia();

    return () => {
        stopMedia();
    };
   }, [startMedia, stopMedia]);

    return <h1>MeetX Meeting Room id : {roomId}</h1>
}

export default Meeting;