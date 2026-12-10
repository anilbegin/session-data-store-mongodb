// storing sesison data in a MongoDB Database
// alot of changes compared to Older versions taught by Brad Schiff
// Back this up into Github
const path = require('path')
const express = require('express')
const session = require('express-session')
const MongoStore = require("connect-mongo").default
const client = require("./db.js")
const app = express()


app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'view'))

app.use(express.urlencoded({extended: false}))
app.use(express.json())

app.use(session({ // configuration Object
  secret: 'super secret hard to guess code',
  resave: false,
  saveUninitialized: false,
  cookie: {},
  store: MongoStore.create({client: client})
}))

app.get('/', (req, res) => {
  let username = "Guest"
  if(req.session.user) username = req.session.user
  res.render('home', {username})
})

app.post('/login', (req, res) => {
  console.log(req.session)
  req.session.user = req.body.username.trim()
  res.send(`<p>Thank you</p>
            <a href='/'>back home</a>
    `)
})

app.post('/logout', (req, res) => {
  req.session.destroy(err => {
    res.clearCookie('my_session')
    res.redirect("/")
  })
})

module.exports = app