import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
import dotenv from "dotenv"


dotenv.config({
    path: "./.env"
})


const app = express()


app.use(cors({
    origin: process.env.ORIGIN,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
}))
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())


import userRouter from "./routes/auth.routes.js"
import clubRouter from "./routes/club.routes.js"
import eventRouter from "./routes/event.routes.js"

app.use("/api/v1/user",userRouter)
app.use("/api/v1/club",clubRouter)
app.use("/api/v1/event",eventRouter)


export default app