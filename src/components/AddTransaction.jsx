import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function AddTransaction() {
  const { addTransaction, role } = useApp();

  const [form, setForm] = useState({
    date: "",
    amount: "",
    category: "",
    type: "expense",
  });

  if (role !== "admin") return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    addTransaction({
      ...form,
      amount: Number(form.amount),
    });

    setForm({ date: "", amount: "", category: "", type: "expense" });
  };

  return (
    <form onSubmit={handleSubmit} className="glass p-4 space-y-3">
      <h2 className="text-lg font-semibold">➕ Add Transaction</h2>

      <input
        type="date"
        value={form.date}
        onChange={(e) => setForm({ ...form, date: e.target.value })}
        className="w-full p-2 bg-gray-800 text-white rounded border border-gray-600"
        required
      />

      <input
        type="number"
        placeholder="Amount"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: e.target.value })}
        className="w-full p-2 bg-gray-800 text-white rounded border border-gray-600"
        required
      />

      <input
        type="text"
        placeholder="Category"
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
        className="w-full p-2 bg-gray-800 text-white rounded border border-gray-600"
        required
      />

      <select
        value={form.type}
        onChange={(e) => setForm({ ...form, type: e.target.value })}
        className="w-full p-2 bg-gray-800 text-white rounded border border-gray-600"
      >
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>

      <button className="bg-green-500 px-4 py-2 rounded hover:bg-green-600 transition">
        Add Transaction
      </button>
    </form>
  );
}