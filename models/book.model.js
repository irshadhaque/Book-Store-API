const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title : {
        type: String,
        required: [true, 'Title is required'],
        trim: true,
        maxLength: [100, 'Book Title cannot be more than 100 characters']
    },
    author : {
        type: String,
        required: [true, 'Author name is required'],
        trim: true,
    },
    publishedOn : {
        type: Number,
        required: [true, 'Year is required'],
        max : [new Date().getFullYear(), 'Date cannot be in future']
    }
}, {timestamps: true});

module.exports = mongoose.model("Book", bookSchema);