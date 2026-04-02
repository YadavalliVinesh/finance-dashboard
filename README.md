# 💰 Finance Dashboard UI

A modern and interactive finance dashboard built using React and Tailwind CSS.
This project demonstrates frontend design, state management, and data visualization for financial tracking.

---

## 🚀 Features

### 📊 Dashboard Overview

* Displays **Total Balance, Income, and Expenses**
* Includes **trend analysis (line chart)**
* Shows **spending breakdown (pie chart)**

### 📋 Transactions Management

* View all transactions with:

  * Date
  * Category
  * Amount
  * Type (Income / Expense)
* 🔍 Search transactions by category
* 🔽 Sort transactions (latest / highest amount)

### 👤 Role-Based UI

* **Viewer**

  * Can only view data
* **Admin**

  * Can add transactions
  * Can delete transactions

### 📌 Insights Section

* Highest spending category
* Total expense
* Average expense per transaction

### 💾 Data Persistence

* Transactions are stored in **localStorage**
* Data remains after page refresh

---

## 🛠 Tech Stack

* **React (Vite)**
* **Tailwind CSS**
* **Recharts (for charts)**
* **Context API (state management)**

---

## ⚙️ Installation & Setup

1. Clone the repository

```bash
git clone <your-repo-link>
cd finance-dashboard
```

2. Install dependencies

```bash
npm install
```

3. Run the project

```bash
npm run dev
```

4. Open in browser

```bash
http://localhost:5173
```

---

## 🧠 Approach

* Used **component-based architecture** for modular design
* Managed global state using **React Context API**
* Implemented **role-based UI logic** without backend
* Used **Recharts** for visualizing financial data
* Added **localStorage** for persistence
* Focused on **clean UI/UX and responsiveness**

---

## 📌 Assumptions

* Data is mock/static (no backend integration)
* Role switching is simulated on frontend
* Focus is on frontend logic and UI design

---

## 🌟 Possible Improvements

* Dark/Light mode toggle
* Backend integration (Node.js / Firebase)
* Authentication system
* Export transactions (CSV / JSON)
* Advanced filtering (date range, category)

---

## 🙌 Conclusion

This project demonstrates the ability to:

* Build scalable frontend applications
* Design clean and intuitive UI
* Handle state and user interactions effectively
* Visualize data meaningfully

---

## 🔗 Links

* GitHub Repo: <your-repo-link>
* Live Demo: <your-vercel-link> (if deployed)
