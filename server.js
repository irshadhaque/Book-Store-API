const express = require('express');
require('dotenv').config();
const app = express();
const connectDB = require('./db/index.db.js');

const port = process.env.PORT || 4000;

connectDB().then(() => {
        app.on("error", (error) => {                //listener
            console.log("ERROR : ", error);
            throw error;
        })

        app.listen(port, () => {
            console.log(`App is listening on http://localhost:${process.env.PORT}`);
        })
    })
    .catch((err) => {
        console.log("MONGO DB connection failure!!", err);
    });
app.get('/', (req, res) => {
    res.send('Hello World');
})

