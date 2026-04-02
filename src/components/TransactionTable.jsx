import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function TransactionTable() {
  const { transactions, deleteTransaction, role } = useApp();
  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState("latest");

  if (transactions.length === 0) {
    return (
      <div className="glass p-6 text-center text-gray-400">
        No transactions yet 🚀
      </div>
    );
  }

  let filtered = transactions.filter((t) =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  if (sortType === "high") {
    filtered.sort((a, b) => b.amount - a.amount);
  } else {
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  return (
    <div className="glass p-4 overflow-x-auto">
      {/* Search + Sort */}
      <div className="flex justify-between mb-3">
        <input
          placeholder="Search category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-2 bg-gray-800 text-white rounded border border-gray-600"
        />

        <select
          onChange={(e) => setSortType(e.target.value)}
          className="bg-gray-800 text-white px-2 py-1 rounded"
        >
          <option value="latest">Latest</option>
          <option value="high">High Amount</option>
        </select>
      </div>

      {/* Table */}
      <table className="w-full text-left text-gray-300">
        <thead className="text-gray-400 border-b border-gray-700">
          <tr>
            <th>Date</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Type</th>
            {role === "admin" && <th>Action</th>}
          </tr>
        </thead>

        <tbody>
          {filtered.map((t) => (
            <tr key={t.id} className="hover:bg-gray-700/40 transition">
              <td>{t.date}</td>
              <td>{t.category}</td>
              <td>₹{t.amount}</td>
              <td>{t.type}</td>

              {role === "admin" && (
                <td>
                  <button
                    onClick={() => deleteTransaction(t.id)}
                    className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}