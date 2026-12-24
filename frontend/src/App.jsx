
import './App.css';
import { useState, useEffect } from 'react';

function App() {
  const [totalExpenses, setTotalExpenses] = useState(0);
  const [totalAmountSpent, setTotalAmountSpent] = useState(0);
  const [monthlyBudget, setMonthlyBudget] = useState(0);
  const [budgetAlert, setBudgetAlert] = useState('Normal');
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [newBudget, setNewBudget] = useState('');
  const [remainingBudget, setRemainingBudget] = useState(0);
  const [budgetUtilization, setBudgetUtilization] = useState(0);
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterMonth, setFilterMonth] = useState('All');

  useEffect(() => {
    fetch('http://localhost:5000/api/expenses/summary')
      .then((response) => response.json())
      .then((data) => {
        setTotalExpenses(data.totalExpenses);
        setTotalAmountSpent(data.totalAmountSpent);
      })
      .catch((error) => console.log('Error:', error));

    fetch('http://localhost:5000/api/budget/2026-12')
      .then((response) => response.json())
      .then((data) => {
        setMonthlyBudget(data.amount);
      })
      .catch((error) => console.log('Budget Error:', error));

    fetch('http://localhost:5000/api/budget-status/2026-12')
      .then((response) => response.json())
      .then((data) => {
  setBudgetAlert(data.alert);
  setRemainingBudget(data.remainingBudget);
  setBudgetUtilization(data.percentageUsed);
})
      .catch((error) => console.log('Alert Error:', error));

    fetch('http://localhost:5000/api/expenses')
      .then((response) => response.json())
      .then((data) => {
        setExpenses(data);
      })
      .catch((error) => console.log('Expenses Error:', error));
  }, []);

  const addExpense = () => {
    if (!title.trim() || Number(amount) <= 0) {
  alert('Please enter valid expense details');
  return;
}
    fetch('http://localhost:5000/api/expenses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        title,
        amount: Number(amount),
        category
      })
    })
      .then((response) => response.json())
      .then((data) => {
        console.log('Expense Added:', data);

        setTitle('');
        setAmount('');

        fetch('http://localhost:5000/api/expenses')
          .then((response) => response.json())
          .then((data) => setExpenses(data));

        fetch('http://localhost:5000/api/expenses/summary')
          .then((response) => response.json())
          .then((data) => {
            setTotalExpenses(data.totalExpenses);
            setTotalAmountSpent(data.totalAmountSpent);
          });

        fetch('http://localhost:5000/api/budget-status/2026-12')
  .then((response) => response.json())
  .then((data) => {
  setBudgetAlert(data.alert);
  setRemainingBudget(data.remainingBudget);
  setBudgetUtilization(data.percentageUsed);
});
      })
      .catch((error) => console.log('Error:', error));
  };

  const updateBudget = () => {
  if (Number(newBudget) <= 0) {
    alert('Please enter a valid budget amount');
    return;
  }

  fetch('http://localhost:5000/api/budget/2026-12', {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      amount: Number(newBudget)
    })
  })
    .then((response) => response.json())
    .then((data) => {
      console.log('Budget Updated:', data);
      setMonthlyBudget(data.budget.amount);
      setNewBudget('');
      alert('Budget Updated Successfully!');
      fetch('http://localhost:5000/api/budget-status/2026-12')
  .then((response) => response.json())
  .then((data) => {
    setBudgetAlert(data.alert);
    setRemainingBudget(data.remainingBudget);
    setBudgetUtilization(data.percentageUsed);
  });
    })
    .catch((error) => console.log('Budget Update Error:', error));
};

  const deleteExpense = (id) => {
    fetch(`http://localhost:5000/api/expenses/${id}`, {
      method: 'DELETE'
    })
      .then((response) => response.json())
      .then((data) => {
        console.log('Expense Deleted:', data);

        fetch('http://localhost:5000/api/expenses')
          .then((response) => response.json())
          .then((data) => setExpenses(data));

        fetch('http://localhost:5000/api/expenses/summary')
          .then((response) => response.json())
          .then((data) => {
            setTotalExpenses(data.totalExpenses);
            setTotalAmountSpent(data.totalAmountSpent);
          });

        fetch('http://localhost:5000/api/budget-status/2026-12')
          .then((response) => response.json())
          .then((data) => {
  setBudgetAlert(data.alert);
  setRemainingBudget(data.remainingBudget);
  setBudgetUtilization(data.percentageUsed);
});
      })
      .catch((error) => console.log('Delete Error:', error));
  };

  // NEW EDIT FUNCTION
  const editExpense = (expense) => {
    const updatedTitle = prompt('Enter new title:', expense.title);
    const updatedAmount = prompt('Enter new amount:', expense.amount);

    if (updatedTitle && updatedAmount) {
      fetch(`http://localhost:5000/api/expenses/${expense._id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          title: updatedTitle,
          amount: Number(updatedAmount)
        })
      })
        .then((response) => response.json())
        .then((data) => {
          console.log('Expense Updated:', data);

          fetch('http://localhost:5000/api/expenses')
            .then((response) => response.json())
            .then((data) => setExpenses(data));

          fetch('http://localhost:5000/api/expenses/summary')
            .then((response) => response.json())
            .then((data) => {
              setTotalExpenses(data.totalExpenses);
              setTotalAmountSpent(data.totalAmountSpent);
            });

          fetch('http://localhost:5000/api/budget-status/2026-12')
            .then((response) => response.json())
            .then((data) => {
  setBudgetAlert(data.alert);
  setRemainingBudget(data.remainingBudget);
  setBudgetUtilization(data.percentageUsed);
});
        })
        .catch((error) => console.log('Update Error:', error));
    }
  };

  const filteredExpenses = expenses.filter((expense) => {
  const categoryMatch =
    filterCategory === 'All' || expense.category === filterCategory;

  const monthMatch =
    filterMonth === 'All' ||
    expense.date.substring(0, 7) === filterMonth;

  return categoryMatch && monthMatch;
});

  return (
    <div className="dashboard">
      <h1>Budget & Expense Tracker</h1>
      <p>Manage your expenses and monthly budget.</p>
      <p>Budget Status: {budgetAlert}</p>

      <div className="summary-container">
        <div className="summary-card">
          <h3>Total Expenses</h3>
          <h2>{totalExpenses}</h2>
        </div>

        <div className="summary-card">
          <h3>Total Amount Spent</h3>
          <h2>₹{totalAmountSpent}</h2>
        </div>

        <div className="summary-card">
          <h3>Monthly Budget</h3>
          <h2>₹{monthlyBudget}</h2>
        </div>
        <div className="summary-card">
  <h3>Remaining Budget</h3>
  <h2>₹{remainingBudget}</h2>
</div>

<div className="summary-card">
  <h3>Budget Utilization</h3>
  <h2>{budgetUtilization}%</h2>
</div>
      </div>

<h2>Update Monthly Budget</h2>

<div className="expense-form">
  <input
    type="number"
    placeholder="Enter New Monthly Budget"
    value={newBudget}
    onChange={(e) => setNewBudget(e.target.value)}
  />
</div>

<button onClick={updateBudget}>Update Budget</button>
      <h2>Add New Expense</h2>

      <div className="expense-form">
        <input
          type="text"
          placeholder="Expense Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="Food">Food</option>
          <option value="Rent">Rent</option>
          <option value="Travel">Travel</option>
          <option value="Utilities">Utilities</option>
          <option value="Tools">Tools</option>
          <option value="Other">Other</option>
</select>
      </div>

      <button onClick={addExpense}>Add Expense</button>

      
      <h2>All Expenses</h2>
      <select
        value={filterCategory}
        onChange={(e) => setFilterCategory(e.target.value)}
      >
        <option value="All">All Categories</option>
        <option value="Food">Food</option>
        <option value="Rent">Rent</option>
        <option value="Travel">Travel</option>
        <option value="Utilities">Utilities</option>
        <option value="Tools">Tools</option>
        <option value="Other">Other</option>
      </select>

      {/* Month Filter - ADD HERE */}
      <input
        type="month"
        value={filterMonth === 'All' ? '' : filterMonth}
        onChange={(e) => setFilterMonth(e.target.value || 'All')}
      />

      <button onClick={() => setFilterMonth('All')}>
        Clear Month Filter
      </button>

      {filteredExpenses.map((expense) => (
        <div className="summary-card" key={expense._id}>
          <h3>{expense.title}</h3>
          <p>Amount: ₹{expense.amount}</p>
          <p>Category: {expense.category}</p>

          <button onClick={() => editExpense(expense)}>
            Edit
          </button>

          <button onClick={() => deleteExpense(expense._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;
