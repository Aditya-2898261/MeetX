import express from "express";
import cors from "cors";

const app = express();

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

app.get("/", (req,res) => {
    res.send("Welcome to MeetX Backend");
});

export default app;