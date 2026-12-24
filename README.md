# Budget & Expense Tracker

A MERN Stack web application to manage daily expenses, set monthly budgets, and monitor spending.

## Features

- Add new expenses.
- View all expenses.
- Edit existing expenses.
- Delete expenses.
- Set and update monthly budgets.
- Track total expenses and total amount spent.
- Calculate remaining budget.
- Display budget utilization percentage.
- Show alerts when budget usage reaches 80% or exceeds 100%.
- Filter expenses by category and month.
- Validate expense details before submission.

## Technologies Used

### Frontend
- React.js
- HTML
- CSS
- JavaScript
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### Tools
- Visual Studio Code
- MongoDB Compass
- REST Client
- Git and GitHub

## Project Architecture

The application uses React.js for the frontend, Node.js and Express.js for backend APIs, and MongoDB for database storage.

## Project Structure

```text
Budget-Expenses-Tracker/
├── backend/
│   ├── models/
│   │   ├── Budget.js
│   │   └── Expense.js
│   ├── api-test.http
│   ├── db.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/SamikshaTonde/Budget-Expense-Tracker.git
cd Budget-Expense-Tracker
```

### 2. Start the Backend

```bash
cd backend
npm install
npm run dev
```

Backend URL: http://localhost:5000

### 3. Start the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: http://localhost:5173

### 4. Database Setup

Make sure MongoDB Server is running locally.

Database connection:

```text
mongodb://127.0.0.1:27017/BudgetExpenseTracker
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/expenses | Get all expenses |
| POST | /api/expenses | Add a new expense |
| PATCH | /api/expenses/:id | Update an expense |
| DELETE | /api/expenses/:id | Delete an expense |
| GET | /api/expenses/summary | Get expense summary |
| POST | /api/budget | Create monthly budget |
| GET | /api/budget/:month | Get monthly budget |
| PATCH | /api/budget/:month | Update monthly budget |
| GET | /api/budget-status/:month | Get budget status |

## Budget Alerts

- Normal: Budget usage is below 80%.
- 80% Budget Alert: Spending reaches 80%.
- Budget Exceeded: Spending reaches or exceeds 100%.

## Author

Samiksha Tonde

## GitHub Repository

https://github.com/SamikshaTonde/Budget-Expense-Tracker

## Application Screenshot

![Budget & Expense Tracker Dashboard](dashboard.png)