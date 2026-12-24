//import express (step1)
const express = require('express');

const cors = require('cors');

//import buget
const Budget = require('./models/Budget');

const connectDB = require('./db');

const Expense = require('./models/Expense');

//create express application (step2)
const app = express();

//Add json middleware(step6)
app.use(express.json());

app.use(cors());

//port for communication (step3)
const PORT = 5000;

//first API create (step5)
app.get('/', (req, res) => {
    res.send('Welcome to Budget Expense Tracker API');
});

//Second API create Expenses(send json responses GETAPI)(step7)


app.get('/api/expenses', async (req, res) => {
    try {
        const expenses = await Expense.find();

        res.json(expenses);
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Dashboard Summary API
app.get('/api/expenses/summary', async (req, res) => {
    try {
        const totalExpenses = await Expense.countDocuments();

        const result = await Expense.aggregate([
            {
                $group: {
                    _id: null,
                    totalAmount: { $sum: '$amount' }
                }
            }
        ]);

        const totalAmountSpent = result.length > 0
            ? result[0].totalAmount
            : 0;

        res.json({
            totalExpenses,
            totalAmountSpent
        });
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// POST Budget API
app.post('/api/budget', async (req, res) => {
    try {
        const newBudget = new Budget(req.body);

        const savedBudget = await newBudget.save();

        res.status(201).json({
            message: 'Budget added successfully',
            budget: savedBudget
        });
    }
    catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// GET Budget API
app.get('/api/budget/:month', async (req, res) => {
    try {
        const budget = await Budget.findOne({
            month: req.params.month
        });

        if (!budget) {
            return res.status(404).json({
                message: 'Budget not found'
            });
        }

        res.json(budget);
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// PATCH Budget API
app.patch('/api/budget/:month', async (req, res) => {
    try {
        const updatedBudget = await Budget.findOneAndUpdate(
            { month: req.params.month },
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedBudget) {
            return res.status(404).json({
                message: 'Budget not found'
            });
        }

        res.json({
            message: 'Budget updated successfully',
            budget: updatedBudget
        });
    }
    catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// Budget Status API
app.get('/api/budget-status/:month', async (req, res) => {
    try {
        const month = req.params.month;

        const budget = await Budget.findOne({ month });

        if (!budget) {
            return res.status(404).json({
                message: 'Budget not found'
            });
        }

        const expenses = await Expense.find({
            date: {
                $gte: new Date(`${month}-01`),
                $lt: new Date(
                    new Date(`${month}-01`).setMonth(
                        new Date(`${month}-01`).getMonth() + 1
                    )
                )
            }
        });

        const totalSpent = expenses.reduce(
            (total, expense) => total + expense.amount,
            0
        );

        const remainingBudget = budget.amount - totalSpent;

        const percentageUsed = (totalSpent / budget.amount) * 100;

        let alert = 'Normal';

        if (percentageUsed >= 100) {
            alert = 'Budget Exceeded';
        }
        else if (percentageUsed >= 80) {
            alert = '80% Budget Alert';
        }

        res.json({
            month,
            totalBudget: budget.amount,
            totalSpent,
            remainingBudget,
            percentageUsed: Number(percentageUsed.toFixed(2)),
            alert
        });
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

//Post api add (step8)
app.post('/api/expenses', async (req, res) => {
    try {
        const newExpense = new Expense(req.body);

        const savedExpense = await newExpense.save();

        res.status(201).json({
            message: 'Expense added successfully',
            expense: savedExpense
        });
    }
    catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

//delete api
app.delete('/api/expenses/:id', async (req, res) => {
    try {
        const deletedExpense = await Expense.findByIdAndDelete(req.params.id);

        if (!deletedExpense) {
            return res.status(404).json({
                message: 'Expense not found'
            });
        }

        res.json({
            message: 'Expense deleted successfully'
        });
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// PATCH API - Update Expense
app.patch('/api/expenses/:id', async (req, res) => {
    try {
        const updatedExpense = await Expense.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedExpense) {
            return res.status(404).json({
                message: 'Expense not found'
            });
        }

        res.json({
            message: 'Expense updated successfully',
            expense: updatedExpense
        });
    }
    catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

connectDB();

//start backend server (step4)
app.listen(PORT , () =>{
    console.log(`server is running on port ${PORT}`);
});

