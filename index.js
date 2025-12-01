//  BOOK STORE API


const fs = require('node:fs')
const express = require('express');
const app = express();

const PORT =8000;


// In memory DB

const books = [
    {id:1,title:'Book one',author:'Author One'},
    {id:2,title:'Book two',author:'Author Two'}
]


// types of  middleware 
// 1. Global middleware
// 2. Route level middleware
// 3. Router middleware    - Router in express

// extra  -logic to match a middleware onlywhen specific route is matched 
// app.use('/books',(req,res,next) => {

// })


function loggerMiddleware (req,res,next){
    const log = `\n[${Date.now()}] ${req.method} ${req.path}`;
    fs.appendFileSync(`log.txt`,log,'utf-8');
    next()
}

function customMiddleware(req,res,next){
    console.log('I am a custom middleware ');
    next()
}
// Middleware (plugins)


app.use(express.json())
app.use(loggerMiddleware)

// app.use(customMiddleware)


// Routes
app.get('/books',(req,res) => {
    res.setHeader('x-piy', 'Ali Imam')     //custom header
    res.json(books)
})

app.get('/books/:id',customMiddleware,(req,res) => {
    const id = parseInt(req.params.id);
    if(isNaN(id)){
        return res.status(400).json({error:`id must be a number`})
    }
    const book = books.find((el) => el.id == id);     //SELECT * from books where id={id}
    if(!book){
        return res
        .status(400)
        .json({error:`Book with id ${id} does not exists!`})
    }
   return  res.json(book)
})


app.post('/books',(req,res) => {
    const {title,author} = req.body;
    if(!title || title === ''){
        return res.status(400).json({error:'title is required'})
    }
      if(!author || author === ''){
        return res.status(400).json({error:'author is required'})
    }

    const id = books.length+1;
    const book = {id,title,author};
    books.push(book);
    return res.status(201).json({message:'Book created successfully',id})
})

app.delete('/books/:id',(req,res) => {
    const id = parseInt(req.params.id);
    if(isNaN(id)){
        return res.status(400).json({error:`id must be a number`});
    }
    const indexToDelete = books.findIndex((e) => e.id == id);
    if(indexToDelete < 0){
        return res.status(404).json({error:`Book with the id ${id} does not exists!`})
    }
     books.splice(indexToDelete,1);
    return  res.status(200).json({message:'book deleted successfully'});
})


app.listen(PORT,() => {
    console.log(`server is running on port ${PORT}`)
})