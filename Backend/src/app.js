const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")

const app = express()

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: "https://full-stack-1-zb1b.onrender.com",

    credentials: true
}))


const authRouter = require("./routes/auth.routes")
const interviewRouter = require("./routes/interview.routes")



app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter)



module.exports = app