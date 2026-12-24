const mongoose = require('mongoose');

const budgetSchema = new mongoose.Schema({
    month: {
        type: String,
        required: true,
        unique: true
    },
    amount: {
        type: Number,
        required: true,
        min: [1, 'Budget must be greater than 0']
    }
});

const Budget = mongoose.model('Budget', budgetSchema);

module.exports = Budget;