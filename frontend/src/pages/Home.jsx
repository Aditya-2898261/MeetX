import { useNavigate } from "react-router-dom";


function Home() {

    const navigate = useNavigate();

    function handleLogin() {
      navigate("/login");
    }

    return (
     <>
       <h1>MeetX Home Page</h1>
       <button onClick={handleLogin}> Go to Login</button>
     </>
    );
}

export default Home;