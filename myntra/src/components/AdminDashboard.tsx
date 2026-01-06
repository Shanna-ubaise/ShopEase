import React, { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

type SalesItem = {
  product_id: number;
  name: string;
  total_quantity: number;
  total_sales: number;
};

const refreshAccessToken = async (refreshToken: string | null) => {
  if (!refreshToken) return null;
  try {
    const res = await axios.post("http://127.0.0.1:8000/token/refresh/", {
      refresh: refreshToken,
    });
    const newAccess = res.data.access;
    localStorage.setItem("access_token", newAccess);
    return newAccess;
  } catch (err) {
    console.warn("Refresh token failed:", err);
    return null;
  }
};

const AdminDashboard: React.FC = () => {
  const [salesData, setSalesData] = useState<SalesItem[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("loggedInUser") || "{}");
    if (!user?.is_superuser) {
      navigate("/login");
    }
  }, [navigate]);

  useEffect(() => {
    let mounted = true;

    const fetchSales = async () => {
      let token = localStorage.getItem("access_token");
      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const res = await axios.get<SalesItem[]>(
          "http://127.0.0.1:8000/api/sales-summary/",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (mounted) setSalesData(res.data);
      } catch (err: any) {
        if (err.response?.status === 401) {
          const refresh = localStorage.getItem("refresh_token");
          const newAccess = await refreshAccessToken(refresh);
          if (newAccess) {
            try {
              const res = await axios.get<SalesItem[]>(
                "http://127.0.0.1:8000/api/sales-summary/",
                { headers: { Authorization: `Bearer ${newAccess}` } }
              );
              if (mounted) setSalesData(res.data);
              return;
            } catch (err2) {
              console.error("Second attempt failed:", err2);
            }
          }
          navigate("/login");
        } else {
          console.error("Error fetching sales data:", err);
        }
      }
    };

    fetchSales();
    return () => {
      mounted = false;
    };
  }, [navigate]);

  const chartData = {
    labels: salesData.map((s) => s.name),
    datasets: [
      {
        label: "Items Sold",
        data: salesData.map((s) => s.total_quantity),
        backgroundColor: "rgba(99, 102, 241, 0.8)",
        borderColor: "rgba(99, 102, 241, 1)",
        borderWidth: 2,
        borderRadius: 6,
        yAxisID: "y",
      },
      {
        label: "Total Sales (₹)",
        data: salesData.map((s) => s.total_sales),
        backgroundColor: "rgba(34, 197, 94, 0.8)",
        borderColor: "rgba(34, 197, 94, 1)",
        borderWidth: 2,
        borderRadius: 6,
        yAxisID: "y1",
      },
    ],
  };

  const chartOptions: any = {
    responsive: true,
    maintainAspectRatio: true,
    interaction: {
      mode: "index",
      intersect: false,
    },
    plugins: {
      legend: {
        position: "top",
        labels: {
          padding: 15,
          font: { size: 13, weight: 500 },
          usePointStyle: true,
          pointStyle: "circle",
        },
      },
      title: {
        display: true,
        text: "Sales Performance by Product",
        font: { size: 18, weight: 600 },
        padding: { bottom: 20 },
        color: "#1f2937",
      },
      tooltip: {
        backgroundColor: "rgba(0, 0, 0, 0.8)",
        padding: 12,
        titleFont: { size: 14, weight: 600 },
        bodyFont: { size: 13 },
        borderColor: "rgba(255, 255, 255, 0.1)",
        borderWidth: 1,
        callbacks: {
          label: function (context: any) {
            const label = context.dataset.label || "";
            const value = context.parsed?.y ?? context.raw;
            if (context.dataset.yAxisID === "y1") {
              return `${label}: ₹${Number(value).toLocaleString('en-IN')}`;
            }
            return `${label}: ${Number(value).toLocaleString('en-IN')}`;
          },
        },
      },
    },
    scales: {
      y: {
        type: "linear",
        display: true,
        position: "left",
        beginAtZero: true,
        title: {
          display: true,
          text: "Items Sold",
          font: { size: 12, weight: 600 },
          color: "#6366f1",
        },
        grid: {
          color: "rgba(0, 0, 0, 0.05)",
        },
      },
      y1: {
        type: "linear",
        display: true,
        position: "right",
        beginAtZero: true,
        grid: { drawOnChartArea: false },
        title: {
          display: true,
          text: "Revenue (₹)",
          font: { size: 12, weight: 600 },
          color: "#22c55e",
        },
        ticks: {
          callback: function (value: any) {
            return "₹" + Number(value).toLocaleString('en-IN');
          },
        },
      },
      x: {
        grid: { display: false },
        ticks: {
          font: { size: 11 },
        },
      },
    },
  };

  const totalRevenue = salesData.reduce((sum, it) => sum + (it.total_sales || 0), 0);
  const totalItems = salesData.reduce((sum, it) => sum + (it.total_quantity || 0), 0);
  const avgSalePerItem = totalItems > 0 ? totalRevenue / totalItems : 0;
  const totalProducts = salesData.length;

  return (
    <div style={{ padding: "2rem", backgroundColor: "#f8fafc", minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ marginBottom: "2rem", textAlign: "center" }}>
        <h1 style={{ color: "#0f172a", fontWeight: 700, marginBottom: "0.5rem", fontSize: 32 }}>
          Admin Dashboard
        </h1>
        <p style={{ color: "#64748b", fontSize: 15, margin: 0 }}>
          Welcome back! Here's your sales overview
        </p>
      </div>

      {/* Stats Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "1.5rem",
          marginBottom: "2rem",
        }}
      >
        {/* Total Revenue Card */}
        <div
          style={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            padding: "1.5rem",
            borderRadius: 12,
            boxShadow: "0 4px 6px rgba(0,0,0,0.07), 0 10px 15px rgba(0,0,0,0.1)",
            color: "white",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div style={{ position: "relative", zIndex: 1 }}>
            <p style={{ margin: 0, fontSize: 14, opacity: 0.9, fontWeight: 500 }}>💰 Total Revenue</p>
            <p style={{ margin: "8px 0 0", fontSize: 28, fontWeight: 700 }}>
              ₹{totalRevenue.toLocaleString('en-IN')}
            </p>
            <p style={{ margin: "4px 0 0", fontSize: 12, opacity: 0.8 }}>All time sales</p>
          </div>
          <div
            style={{
              position: "absolute",
              top: -20,
              right: -20,
              width: 100,
              height: 100,
              background: "rgba(255,255,255,0.1)",
              borderRadius: "50%",
            }}
          />
        </div>

        {/* Total Items Card */}
        <div
          style={{
            background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
            padding: "1.5rem",
            borderRadius: 12,
            boxShadow: "0 4px 6px rgba(0,0,0,0.07), 0 10px 15px rgba(0,0,0,0.1)",
            color: "white",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div style={{ position: "relative", zIndex: 1 }}>
            <p style={{ margin: 0, fontSize: 14, opacity: 0.9, fontWeight: 500 }}>📦 Items Sold</p>
            <p style={{ margin: "8px 0 0", fontSize: 28, fontWeight: 700 }}>{totalItems}</p>
            <p style={{ margin: "4px 0 0", fontSize: 12, opacity: 0.8 }}>Total quantity</p>
          </div>
          <div
            style={{
              position: "absolute",
              top: -20,
              right: -20,
              width: 100,
              height: 100,
              background: "rgba(255,255,255,0.1)",
              borderRadius: "50%",
            }}
          />
        </div>

        {/* Average Sale Card */}
        <div
          style={{
            background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
            padding: "1.5rem",
            borderRadius: 12,
            boxShadow: "0 4px 6px rgba(0,0,0,0.07), 0 10px 15px rgba(0,0,0,0.1)",
            color: "white",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div style={{ position: "relative", zIndex: 1 }}>
            <p style={{ margin: 0, fontSize: 14, opacity: 0.9, fontWeight: 500 }}>📊 Avg Sale/Item</p>
            <p style={{ margin: "8px 0 0", fontSize: 28, fontWeight: 700 }}>
              ₹{avgSalePerItem.toFixed(2)}
            </p>
            <p style={{ margin: "4px 0 0", fontSize: 12, opacity: 0.8 }}>Per unit</p>
          </div>
          <div
            style={{
              position: "absolute",
              top: -20,
              right: -20,
              width: 100,
              height: 100,
              background: "rgba(255,255,255,0.1)",
              borderRadius: "50%",
            }}
          />
        </div>

        {/* Total Products Card */}
        <div
          style={{
            background: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
            padding: "1.5rem",
            borderRadius: 12,
            boxShadow: "0 4px 6px rgba(0,0,0,0.07), 0 10px 15px rgba(0,0,0,0.1)",
            color: "white",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div style={{ position: "relative", zIndex: 1 }}>
            <p style={{ margin: 0, fontSize: 14, opacity: 0.9, fontWeight: 500 }}>🛍️ Products</p>
            <p style={{ margin: "8px 0 0", fontSize: 28, fontWeight: 700 }}>{totalProducts}</p>
            <p style={{ margin: "4px 0 0", fontSize: 12, opacity: 0.8 }}>In catalog</p>
          </div>
          <div
            style={{
              position: "absolute",
              top: -20,
              right: -20,
              width: 100,
              height: 100,
              background: "rgba(255,255,255,0.1)",
              borderRadius: "50%",
            }}
          />
        </div>
      </div>

      {/* Chart Section */}
      <div
        style={{
          background: "white",
          padding: "2rem",
          borderRadius: 12,
          boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 4px 6px rgba(0,0,0,0.05)",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {salesData.length > 0 ? (
          <div style={{ height: 480, maxWidth: "900px", margin: "0 auto" }}>
            <Bar data={chartData} options={chartOptions} />
          </div>
        ) : (
          <div style={{ textAlign: "center", padding: "4rem 2rem" }}>
            <p style={{ color: "#94a3b8", fontSize: 16, margin: 0 }}>📊 No sales data available yet</p>
            <p style={{ color: "#cbd5e1", fontSize: 14, margin: "0.5rem 0 0" }}>
              Sales will appear here once orders are placed
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;