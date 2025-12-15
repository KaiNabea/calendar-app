require("dotenv").config()
const express = require("express")
//const cors = require("cors")
//const cookieParser = require("cookie-parser")
//const connectDB = require("")
const app = express()

const HOST = "localhost"
const PORT = 3000

//app.use(cors())
//app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
//app.use(connectDB)

app.get('/', (req, res, next) => {
    res.json({ message: "Hello from express!" })
})

app.listen(PORT, HOST, (error) => {
    if (error) console.log(error.message)
    else console.log(`Server running from http://${HOST}:${PORT}`)
})