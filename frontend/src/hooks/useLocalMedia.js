import { useCallback, useRef, useState } from "react";

function useLocalMedia(){
   
   const streamRef = useRef(null);
   const activeRequestRef = useRef(null);
   
   const [isLoading, setIsLoading] = useState(false);
   const [mediaStream, setMediaStream] = useState(null);
   const [error, setError] = useState(null);


   const startMedia = useCallback(async () => {

        const request = {cancelled: false};
        activeRequestRef.current = request; 

        setIsLoading(true);
        setError(null);

        try{
            const stream = await navigator.mediaDevices.getUserMedia({
             video: true,
              audio: true
            });

            if(request.cancelled || activeRequestRef.current !== request){
                stream.getTracks().forEach((track) => track.stop());
                return;
            }

            streamRef.current = stream;
            setMediaStream(stream);
        }catch(error){
            if (
                !request.cancelled &&
                activeRequestRef.current === request
            ){
                setError(error.message);
            }
        }finally{
            if (
                !request.cancelled &&
                activeRequestRef.current === request
             ){
                    setIsLoading(false);
                    activeRequestRef.current = null;
              } 
        }
   }, []); 
   

   const stopMedia = useCallback(() => {

      if(activeRequestRef.current){
        activeRequestRef.current.cancelled = true;
        activeRequestRef.current = null;
      }

      if(streamRef.current){
        streamRef.current.getTracks().forEach((track) => {
            track.stop();
        });
      }

      streamRef.current = null;
      setMediaStream(null);
      setIsLoading(false);
   },[]);


   const toggleCamera = () => {
        if(!streamRef.current){
            return null;
        }

        const videoTrack = streamRef.current.getVideoTracks()[0];
        if(!videoTrack) {
            return null;
        }

        videoTrack.enabled = !videoTrack.enabled;

        return videoTrack.enabled;
    }

    const toggleMicroPhone = () => {
        if(!streamRef.current){
            return null;
        }

        const audioTrack = streamRef.current.getAudioTracks()[0];
        if(!audioTrack){
            return null;
        }

        audioTrack.enabled = !audioTrack.enabled;

        return audioTrack.enabled;
    };

   return {
      streamRef,
      mediaStream,
      isLoading,
      error,
      startMedia,
      stopMedia,
      toggleCamera,
      toggleMicroPhone
   };                                                                                          

}

export default useLocalMedia;