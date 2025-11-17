
import React, { useEffect, useState } from "react";
import api from "../api/client";
import Card from "../components/Card";
import ChartCard from "../components/ChartCard";

interface LivePrice {
  asset: string;
  currency: string;
  price: number;
  fetched_at: string;
}

const Dashboard: React.FC = () => {
  const [live, setLive] = useState<LivePrice | null>(null);
  const [history, setHistory] = useState<{ fetched_at: string; price: number }[]>([]);
  const [movingAvg, setMovingAvg] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchLive = async () => {
    setLoading(true);
    try {
      const resp = await api.get<LivePrice>("/crypto/live");
      setLive(resp.data);
      await fetchHistory();
      await fetchMovingAverage();
    } finally {
      setLoading(false);
    }
  };

  const fetchHistory = async () => {
    const resp = await api.get<any[]>("/crypto/history?limit=50");
    const formatted = resp.data
      .map((d) => ({
        fetched_at: d.fetched_at,
        price: d.price,
      }))
      .reverse();
    setHistory(formatted);
  };

  const fetchMovingAverage = async () => {
    const resp = await api.get<{ moving_average: number | null }>("/analytics/moving-average?window=10");
    setMovingAvg(resp.data.moving_average);
  };

  useEffect(() => {
    fetchHistory();
    fetchMovingAverage();
  }, []);

  return (
    <div className="page">
      <div className="grid">
        <Card title="Live BTC Price" subtitle="Fetched from Coindesk via FastAPI">
          <p>{live ? `$${live.price.toLocaleString()}` : "Click refresh to load live price."}</p>
          <button onClick={fetchLive} disabled={loading}>
            {loading ? "Loading..." : "Refresh Live Price"}
          </button>
        </Card>
        <Card title="10-point Moving Average">
          <p>{movingAvg ? `$${movingAvg.toFixed(2)}` : "Not enough data yet."}</p>
        </Card>
      </div>
      <ChartCard title="BTC Price History" data={history} />
    </div>
  );
};

export default Dashboard;
