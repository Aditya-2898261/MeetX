import "../App.css";
import useLocalMedia from "../hooks/useLocalMedia.js";
import { useEffect, useRef, useState } from "react";
import { Link,useParams,useNavigate } from "react-router-dom";

function Meeting() {

   const navigate = useNavigate();
   const { roomId } = useParams();
   const videoRef = useRef(null);


   const [meetingPhase, setMeetingPhase] = useState("pre-join");

   const [isCameraOn, setIsCameraOn] = useState(false);
   const [isMicrophoneOn, setIsMicrophoneOn] = useState(false);

   const handleJoinMeeting = () => {
      setMeetingPhase("active");
   };

   const {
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
      if(videoRef.current){
         videoRef.current.srcObject = mediaStream;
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

         {meetingPhase === "pre-join" && (
            <Link to="/">Cancel</Link>
         )}

         <div className="video-tile">

            {error && !isLoading && (
               <div className="camera-off">
                  <div>
                        <p>Camera and microphone unavailable</p>
                        <button onClick={startMedia}>
                           Retry
                        </button>
                  </div>
               </div>
            )}
            {isLoading && (
               <div className="camera-off">
                     Connecting camera and microphone...
               </div>
            )}
            <video
               ref={videoRef}
               autoPlay
               playsInline
               muted
               style={{ display: isCameraOn ? "block" : "none" }}
            />
            {!isCameraOn && mediaStream && (
               <div className="camera-off">
                     Camera is off
               </div>
            )}

         </div>

         <button disabled={isLoading || !mediaStream}
                  onClick={() => {
                     const newState = toggleCamera();
                     if(newState !== null){
                        setIsCameraOn(newState);
                     }
                  }}
         >
                  {isCameraOn ? "Turn Camera Off" : "Turn Camera On"}
         </button>

         <button disabled={isLoading || !mediaStream}
                  onClick={() => {
                     const newState = toggleMicroPhone();
                     if(newState !== null){
                        setIsMicrophoneOn(newState);
                     }
                  }}
         >
                     { isMicrophoneOn ? "Mute Microphone" : "Unmute Microphone"}
         </button>

         {meetingPhase === "pre-join" && (
             <button
                disabled={isLoading}
                onClick={handleJoinMeeting}
             >
               Join Meeting
             </button>
         )}

         {meetingPhase === "active" && (
            <div>
               <h2>Active Meeting </h2>
               <p>Room ID : {roomId}</p>
               <button onClick={() => {
                  stopMedia();
                  navigate("/");
               }}>
                  Leave Meeting
               </button>
             </div>
         )}
      </div>
    );
}

export default Meeting;