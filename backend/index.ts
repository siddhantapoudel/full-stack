import express from "express"
import dotenv from "dotenv"
const cookieParser = require('cookie-parser');
import cors from "cors"
import router from "./src/routes"
dotenv.config();
const mongoose = require('mongoose');

const DB_CONNECTION = process.env.DATABASE_URL

const corsOptions = {
    origin: "http://localhost:5173"
}

// should be in config/databse.ts
mongoose.connect(DB_CONNECTION, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).
then(() => {
    console.log('Connected to MongoDB');
    mainExec();
}).
catch((error: any) => {
    console.error('Error connecting to MongoDB:', error);
});



// add a global error logger

function mainExec() {
    const PORT = process.env.PORT;

    const app = express();
    app.use(cors(corsOptions));
    app.use(cookieParser());

    // Custom logger middleware
    app.use((req, res, next) => {
        const now = new Date().toISOString();
        console.log(`[${now}] ${req.method} ${req.url}`);
        next(); // Important to call next to proceed to the next middleware
    });


    app.use(router)
    app.listen(PORT, (err)=>{
        console.log(`Server is running on http://localhost:${PORT}`);
    })
}
