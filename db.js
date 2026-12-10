const dotenv = require('dotenv')
dotenv.config()
const {MongoClient} = require("mongodb")

async function startServer() {
  try {
    const client = new MongoClient(process.env.CONNECTIONSTRING)

    await client.connect()

    console.log('Connected to MongoDB successfully!')

    module.exports = client

    const app = require('./app.js')
    app.listen(process.env.PORT)

  } catch (err) {
    console.log(err)
  }
}

startServer()