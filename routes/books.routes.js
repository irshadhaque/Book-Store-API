const {Router} = require('express');

const router = Router();

const {
    getAllBooks,
    getBookDetails,
    addNewBook,
    updateBookDetails,
    deleteBook
} = require('../controllers/books.controller.js');


//get all books
router.get('/get', getAllBooks);
//get book details
router.get('/get/:id', getBookDetails)
//add a new book
router.post('/add', addNewBook);
//update book details
router.put('/update/:id', updateBookDetails);
//delete a book
router.delete('/delete/:id', deleteBook)

module.exports = router;