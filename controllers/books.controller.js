const Book = require('../models/book.model.js');

const getAllBooks = async (req, res) => {
    try {
        const listAllBooks = await Book.find({});
        if(listAllBooks?.length > 0){
         res.status(201).json({
                success: true,
                data: listAllBooks
            })
        }
        else{
            res.status(404).json({
                success: false,
                message: "No books found in the collection"
            })
        }
    } catch (error) {
        console.log("Error listing books, ",error.message);
        res.status(500).json({
                success: false,
                message: "Error displaying books"
            })
    }
}

const getBookDetails = async (req, res) => {
    try {
        const bookDetails = await Book.findById(req.params.id);

        if(!bookDetails){
            return res.status(404).json({
                success: false,
                message: "Book with this id does not exist!!"
        })
    }
        res.status(201).json({
                success: true,
                message: "Book fetched successfully",
                data: bookDetails
        })
    } catch (error) {
        console.log("Error listing books, ",error.message);
        res.status(500).json({
                success: false,
                message: "Error displaying book details"
        })
    }
}

const addNewBook = async (req, res) => {
    try {
        const newBookFormData = req.body;

        const existingBook = await Book.findOne({
            title: newBookFormData.title,
            author: newBookFormData.author,
        })
        if (existingBook) {
            return res.status(409).json({
                success: false,
                message: 'Book already exists',
            })
        }
        const bookCreated = await Book.create(newBookFormData);
        if (bookCreated) {
            res.status(201).json({
                success: true,
                message: 'Book created successfully',
                data: newBookFormData
            })
        }
    } catch (error) {
        console.log("Error Creating book, ", error.message);

        res.status(500).json({
            success: false,
            message: 'Failed to create Book',
        })
    }

}

const updateBookDetails = async (req, res) => {
    try {
        if(!req.body || Object.keys(req.body).length === 0){
            return res.status(400).json({
            success: false,
            message: 'Data to be updated is required!',
        })
    }
    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true } // new: returns updated doc, runValidators: applies schema rules
    );
        if(!updatedBook){
            return res.status(404).json({
            success: false,
            message: 'Book with this id does not exist!!',
        })
        }
        res.status(201).json({
            success: true,
            message: 'Book updated successfully',
            data:{
                old: req.body,
                new: updatedBook
            }
        })
    } catch (error) {
        console.log("Failed to update book data, ", error.message);
        
        res.status(500).json({
            success: false,
            message: `Failed to update book details for the book`
        })
    }
}

const deleteBook = async (req, res) => {
    try {
        const bookToDelete = await Book.findByIdAndDelete(req.params.id);
        if(!bookToDelete){
            return res.status(404).json({
            success: false,
            message: 'Book you are trying to delete does not exist'
            
        })
    }
        return res.status(200).json({
            success: true,
            message: 'Book deleted successfully',
            data: bookToDelete
        })
        }
     catch (error) {
        console.log("Failed to delete book!");

        res.status(500).json({
            success: false,
            message: 'Failed to delete book!'
    })
}
}

module.exports = {
    getAllBooks,
    getBookDetails,
    addNewBook,
    updateBookDetails,
    deleteBook
}

