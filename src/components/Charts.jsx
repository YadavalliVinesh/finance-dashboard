import { useApp } from "../context/AppContext";
import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  PieChart, Pie, Cell, Legend, ResponsiveContainer
} from "recharts";

export default function Charts() {
  const { transactions } = useApp();

  const lineData = transactions.map(t => ({
    date: t.date,
    amount: t.amount,
  }));

  const expenseData = transactions
    .filter(t => t.type === "expense")
    .reduce((acc, curr) => {
      const found = acc.find(a => a.name === curr.category);
      if (found) found.value += curr.amount;
      else acc.push({ name: curr.category, value: curr.amount });
      return acc;
    }, []);

  const COLORS = ["#34d399", "#60a5fa", "#f87171", "#fbbf24"];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

      <div className="bg-gray-900 p-5 rounded-xl shadow-lg">
        <h3 className="mb-3 text-lg">Trend</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={lineData}>
            <XAxis dataKey="date" stroke="#ccc" />
            <YAxis stroke="#ccc" />
            <Tooltip />
            <Line type="monotone" dataKey="amount" stroke="#6366f1" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-gray-900 p-5 rounded-xl shadow-lg">
        <h3 className="mb-3 text-lg">Spending Breakdown</h3>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie data={expenseData} dataKey="value" outerRadius={90}>
              {expenseData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}