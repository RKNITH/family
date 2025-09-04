
import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongo.js'
import memberRouter from './routes/member.route.js'





//  app config

const app = express()
const port = process.env.PORT || 5000


//  middleware
app.use(cors({ origin: "https://family-member-tau.vercel.app/" }))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))





//  database conncection
connectDB()



//  api enpoint
app.get('/', (req, res) => {
    res.status(200).send('Hello Family!')
})

// person routes
app.use("/api/person", memberRouter);




//  listen
app.listen(port, () => {
    console.log(`Listening on localhost:${port}`)
})