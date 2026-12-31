import useLocalMedia from "../hooks/useLocalMedia.js";
import { useEffect, useRef, useState } from "react";
import { Link,useParams } from "react-router-dom";

function Meeting() {

   const { roomId } = useParams();
   const videoRef = useRef(null);

   const [isCameraOn, setIsCameraOn] = useState(false);
   const [isMicrophoneOn, setIsMicrophoneOn] = useState(false);

   const {
    streamRef,
    mediaStream,
    isLoading,
    error,
    startMedia,
    stopMedia,
    toggleCamera,
    toggleMicroPhone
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
   }, [mediaStream]);


   useEffect(() => {
      if(mediaStream){
         const videoTrack = mediaStream.getVideoTracks()[0];
         const audioTrack = mediaStream.getAudioTracks()[0];

         if(videoTrack){
            setIsCameraOn(videoTrack.enabled);
         }
         if(audioTrack){
            setIsMicrophoneOn(audioTrack.enabled);
         }
      }
   },[mediaStream]);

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

         <button disabled={isLoading || !streamRef.current}
                  onClick={() => {
                     const newState = toggleCamera();
                     if(newState !== null){
                        setIsCameraOn(newState);
                     }
                  }}
         >
                  {isCameraOn ? "Turn Camera Off" : "Turn Camera On"}
         </button>

         <button disabled={isLoading || !streamRef.current}
                  onClick={() => {
                     const newState = toggleMicroPhone();
                     if(newState !== null){
                        setIsMicrophoneOn(newState);
                     }
                  }}
         >
                     { isMicrophoneOn ? "Mute Microphone" : "Unmute Microphone"}
         </button>
      </div>
    );
}

export default Meeting;