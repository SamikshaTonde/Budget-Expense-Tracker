const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema({
    title: {
    type: String,
    required: true,
    trim: true,
    minlength: [2, 'Title must be at least 2 characters']
    },
    amount: {
    type: Number,
    required: true,
    min: [1, 'Amount must be greater than 0']
    },
    category: {
    type: String,
    required: true,
    enum: ['Food', 'Rent', 'Travel', 'Utilities', 'Tools', 'Other']
    },
    date: {
        type: Date,
        default: Date.now
    }
});

const Expense = mongoose.model('Expense', expenseSchema);

module.exports = Expense;