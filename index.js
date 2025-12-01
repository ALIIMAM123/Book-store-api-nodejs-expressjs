//  BOOK STORE API

const {loggerMiddleware} = require('./middlewares/logger')
const bookRouter = require('./routes/book.routes');

const express = require('express');
const app = express();
const PORT = 8000;


app.use(express.json())
app.use(loggerMiddleware)
app.use('/books',bookRouter)



app.listen(PORT,() => {
    console.log(`server is running on port ${PORT}`)
})