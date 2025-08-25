import express from "express"
import dotenv from "dotenv"
const cookieParser = require('cookie-parser');
import cors from "cors"

const corsOptions = {
    origin: "https://localhost:5321"
}

dotenv.config();

const PORT = process.env.PORT;

const app = express();
app.use(cors(corsOptions));
app.use(cookieParser());

// add a global error logger

function mainExec() {
    app.listen(PORT, (err)=>{
        console.log(`Server is running on http://localhost:${PORT}`);
    })
}
mainExec();