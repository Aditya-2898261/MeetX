import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Meeting from "./pages/Meeting.jsx";
import socket from "./services/socket.js";

function App() {

  useEffect( () => {

    socket.on("connect", () => {
      console.log("Connected to MeetX server:", socket.id);
    });

    return () => {
      socket.off("connect");
    };

  }, []);

  return (
    <BrowserRouter>
     <Routes>
       <Route path="/" element={<Home/>}/>
       <Route path="/login" element={<Login/>}/>
       <Route path="/meeting/:roomId" element={<Meeting/>}/>
     </Routes>
    </BrowserRouter>
  );
}

export default App;
