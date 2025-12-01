
const express = require('express');
const {BOOKS} = require('../db/book')
const router = express.Router()
const {customMiddleware} = require('../middlewares/logger')

router.get('/',(req,res) => {
    res.setHeader('x-piy', 'Ali Imam')     //custom header
    res.json(BOOKS)
})

router.get('/:id',customMiddleware,(req,res) => {
    const id = parseInt(req.params.id);
    if(isNaN(id)){
        return res.status(400).json({error:`id must be a number`})
    }
    const book = BOOKS.find((el) => el.id == id);     //SELECT * from books where id={id}
    if(!book){
        return res
        .status(400)
        .json({error:`Book with id ${id} does not exists!`})
    }
   return  res.json(book)
})


router.post('/',(req,res) => {
    const {title,author} = req.body;
    if(!title || title === ''){
        return res.status(400).json({error:'title is required'})
    }
      if(!author || author === ''){
        return res.status(400).json({error:'author is required'})
    }

    const id = BOOKS.length+1;
    const book = {id,title,author};
    BOOKS.push(book);
    return res.status(201).json({message:'Book created successfully',id})
})

router.delete('/:id',(req,res) => {
    const id = parseInt(req.params.id);
    if(isNaN(id)){
        return res.status(400).json({error:`id must be a number`});
    }
    const indexToDelete = BOOKS.findIndex((e) => e.id == id);
    if(indexToDelete < 0){
        return res.status(404).json({error:`Book with the id ${id} does not exists!`})
    }
     BOOKS.splice(indexToDelete,1);
    return  res.status(200).json({message:'book deleted successfully'});
})

module.exports  = router