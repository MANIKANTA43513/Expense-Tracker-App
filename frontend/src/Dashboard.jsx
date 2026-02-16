import axios from "axios";
import { useEffect, useState } from "react";
import { PieChart, Pie, Tooltip, Cell } from "recharts";

export default function Dashboard() {
  const token = localStorage.getItem("token");

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  // Fetch Transactions
  const fetchData = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        import.meta.env.VITE_API_URL + "/transactions",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setData(res.data.transactions);
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Add Transaction
  const addTransaction = async () => {
    if (!title || !amount || !category) {
      alert("Fill all fields");
      return;
    }

    try {
      await axios.post(
        import.meta.env.VITE_API_URL + "/transactions",
        {
          title,
          amount: Number(amount),
          category,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTitle("");
      setAmount("");
      setCategory("");
      fetchData();
    } catch (err) {
      alert("Error adding transaction");
    }
  };

  // Total Calculation
  const total = data.reduce((sum, t) => sum + t.amount, 0);

  // Group by category
  const grouped = {};
  data.forEach((t) => {
    grouped[t.category] =
      (grouped[t.category] || 0) + t.amount;
  });

  const chartData = Object.keys(grouped).map((key) => ({
    name: key,
    value: grouped[key],
  }));

  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      }}
    >
      <h2>Total: ₹{total}</h2>

      {loading && <p>Loading...</p>}
      {!loading && data.length === 0 && (
        <p>No transactions found</p>
      )}

      {/* Add Transaction Form */}
      <div style={{ marginBottom: "20px" }}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          placeholder="Amount"
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <input
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <button onClick={addTransaction}>+ Add</button>
      </div>

      {/* Pie Chart */}
      {chartData.length > 0 && (
        <PieChart width={400} height={300}>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            outerRadius={100}
          >
            {chartData.map((_, i) => (
              <Cell key={i} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      )}

      {/* Recent Transactions */}
      <h3>Recent Transactions</h3>
      <ul>
        {data.slice(0, 5).map((t) => (
          <li key={t._id}>
            {t.title} - ₹{t.amount}
          </li>
        ))}
      </ul>
    </div>
  );
}
