import { useCallback, useRef, useState } from "react";

function useLocalMedia(){
   
   const streamRef = useRef(null);
   const activeRequestRef = useRef(null);
   
   const [isLoading, setIsLoading] = useState(false);
   const [error, setError] = useState(null);

   const startMedia = useCallback(async () => {

        const request = {cancelled: false};
        activeRequestRef.current = request; 

        setIsLoading(true);
        setError(null);

        try{
            const stream = await navigator.mediaDevices.getUserMedia({
            video:true,
            audio:true
            });

            if(request.cancelled || activeRequestRef.current !== request){
                stream.getTracks().forEach((track) => track.stop());
                return;
            }

            streamRef.current = stream;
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
      setIsLoading(false);
   },[]);

   return {
      streamRef,
      isLoading,
      error,
      startMedia,
      stopMedia
   };                                                                                          

}

export default useLocalMedia;