import React, { useState, useEffect } from "react";
import "./App.css";

function App() {

  // Load from localStorage
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });

  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  // Add transaction
  function addTransaction() {

    if (text.trim() === "" || amount === "") {
      alert("Please enter description and amount");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      text,
      amount: Number(amount),
      type
    };

    setTransactions([...transactions, newTransaction]);

    setText("");
    setAmount("");
    setType("income");
  }

  // Delete transaction
  function deleteTransaction(id) {
    const updated = transactions.filter(
      (transaction) => transaction.id !== id
    );
    setTransactions(updated);
  }

  // Calculate balance
  const balance = transactions.reduce((total, transaction) => {
    return transaction.type === "income"
      ? total + transaction.amount
      : total - transaction.amount;
  }, 0);

  return (
    <div className="container">

      <h1>Expense Tracker</h1>

      <div className="balance-box">
        <h2>Balance: ₹{balance}</h2>
      </div>

      <div className="form">

        <input
          type="text"
          placeholder="Enter description"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <button onClick={addTransaction}>
          Add Transaction
        </button>

      </div>

      <ul className="transaction-list">

        {transactions.map((transaction) => (

          <li
            key={transaction.id}
            className={transaction.type}
          >

            <div className="transaction-text">
              <strong>{transaction.text}</strong>
              <span>
                ₹{transaction.amount} ({transaction.type})
              </span>
            </div>

            <button
              className="delete-btn"
              onClick={() => deleteTransaction(transaction.id)}
            >
              X
            </button>

          </li>

        ))}

      </ul>

    </div>
  );
}

export default App;
