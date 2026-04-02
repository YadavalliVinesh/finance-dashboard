import { useApp } from "../context/AppContext";

export default function Insights() {
  const { transactions } = useApp();

  const expenseTx = transactions.filter((t) => t.type === "expense");

  const totalExpense = expenseTx.reduce((a, b) => a + b.amount, 0);

  // Highest expense transaction
  const highest = expenseTx.reduce(
    (max, t) => (t.amount > max.amount ? t : max),
    expenseTx[0] || {}
  );

  // Average expense
  const avg =
    expenseTx.length > 0
      ? Math.round(totalExpense / expenseTx.length)
      : 0;

  // ---------- MONTHLY COMPARISON ----------
  const monthly = {};

  transactions.forEach((t) => {
    const month = t.date.slice(0, 7); // YYYY-MM
    monthly[month] = (monthly[month] || 0) + t.amount;
  });

  const months = Object.keys(monthly).sort();
  const latestMonth = months[months.length - 1];
  const prevMonth = months[months.length - 2];

  const monthlyChange =
    prevMonth ? monthly[latestMonth] - monthly[prevMonth] : 0;

  // ---------- YEARLY COMPARISON ----------
  const yearly = {};

  transactions.forEach((t) => {
    const year = t.date.slice(0, 4); // YYYY
    yearly[year] = (yearly[year] || 0) + t.amount;
  });

  const years = Object.keys(yearly).sort();
  const latestYear = years[years.length - 1];
  const prevYear = years[years.length - 2];

  const yearlyChange =
    prevYear ? yearly[latestYear] - yearly[prevYear] : 0;

  return (
    <div className="glass p-5 space-y-2">
      <h2 className="text-xl font-semibold text-gray-300 mb-3">
        📌 Insights
      </h2>

      <p>💸 Highest Spending: <b>{highest?.category || "-"}</b></p>
      <p>📊 Total Expense: ₹{totalExpense}</p>
      <p>📉 Avg Expense: ₹{avg}</p>

      <hr className="border-gray-700 my-2" />

      <p>
        📅 Monthly Change:{" "}
        <b className={monthlyChange >= 0 ? "text-red-400" : "text-green-400"}>
          ₹{monthlyChange}
        </b>
      </p>

      <p>
        📆 Yearly Change:{" "}
        <b className={yearlyChange >= 0 ? "text-red-400" : "text-green-400"}>
          ₹{yearlyChange}
        </b>
      </p>
    </div>
  );
}