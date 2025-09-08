require('dotenv').config();
const express = require('express');
const expressLayout = require('ejs-layout');
const methodOverride = require('method-override')
const connectDB = require('./server/config/db');
const cookieParser = require ('cookie-parser');
const MongoStore = require('connect-mongo');
const expressSession = require('express-session');
const {isActiveRoute} = require('./server/helpers/routeHelpers');

const app = express();
const PORT = process.env.PORT || 5000;

// connecting db
connectDB();

app.use(express.urlencoded({extended: true}))
app.use(express.json());
app.use(express.static('public'));
app.use(cookieParser());
app.use(methodOverride('_method'));

app.use(expressSession({
    secret: 'keyboard cat',
    resave: false,
    saveUninitialized: true,
    store: MongoStore.create({
        mongoUrl: process.env.MONGODB_URI
    })
}));

//Template engine
app.set(expressLayout)
app.set('layout', './layouts/main');
app.set('view engine', 'ejs');

app.locals.isActiveRoute = isActiveRoute;


app.use('/', require('./server/routes/main'));
app.use('/', require('./server/routes/admin'));

// port

app.listen(PORT, ()=>{
    console.log(`server running on http://localhost:${PORT}`);
});
