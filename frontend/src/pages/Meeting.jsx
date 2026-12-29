import useLocalMedia from "../hooks/useLocalMedia.js";
import { useEffect, useRef } from "react";
import { Link,useParams } from "react-router-dom";

function Meeting() {

   const { roomId } = useParams();
   const videoRef = useRef(null);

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


   useEffect(() => {
      if(streamRef.current && videoRef.current){
         videoRef.current.srcObject = streamRef.current;
      }
   }, [isLoading]);

    return (
      <div>
         <h1>MeetX Meeting Room id : {roomId}</h1>

         <Link to="/">Leave meeting</Link>

         {isLoading && <p>Connecting camera and microphone...</p>}

         {error && <p role="alert">{error}</p>}

         <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
         />
      </div>
    );
}

export default Meeting;