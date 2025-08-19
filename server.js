const express = require('express');
require('dotenv').config();
const app = express();
const connectDB = require('./db/index.db.js');
const bookRoutes = require('./routes/books.routes.js');

const port = process.env.PORT || 4000;

app.use(express.json());

connectDB().then(() => {
        app.on("error", (error) => {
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

//book routes...e.g.--/api/books/get
app.use('/api/books', bookRoutes);

