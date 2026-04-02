import { useApp } from "../context/AppContext";
import Charts from "../components/Charts";
import Insights from "../components/Insights";
import AddTransaction from "../components/AddTransaction";
import TransactionTable from "../components/TransactionTable";

export default function Dashboard() {
  const { transactions } = useApp();

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  return (
    <div className="space-y-8">

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 fade-in">

  <div className="glass p-6 hover:scale-105 transition duration-300">
    <p className="text-gray-400">Balance</p>
    <h2 className="text-3xl font-bold text-green-400">₹{balance}</h2>
  </div>

  <div className="glass p-6 hover:scale-105 transition duration-300">
    <p className="text-gray-400">Income</p>
    <h2 className="text-3xl font-bold text-blue-400">₹{income}</h2>
  </div>

  <div className="glass p-6 hover:scale-105 transition duration-300">
    <p className="text-gray-400">Expense</p>
    <h2 className="text-3xl font-bold text-red-400">₹{expense}</h2>
  </div>

</div>

      {/* Charts */}
      <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold mb-4">📊 Analytics</h2>
        <Charts />
      </div>

      {/* Insights */}
      <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
        <Insights />
      </div>

      {/* Add Transaction */}
      <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
        <AddTransaction />
      </div>

      {/* Table */}
      <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
        <TransactionTable />
      </div>
    </div>
  );
}