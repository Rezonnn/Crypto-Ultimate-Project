
import React, { useEffect, useState } from "react";
import api from "../api/client";
import Card from "../components/Card";

interface Alert {
  id: number;
  asset: string;
  currency: string;
  threshold_price: number;
  direction: string;
  is_triggered: boolean;
}

const Alerts: React.FC = () => {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [asset, setAsset] = useState("BTC");
  const [threshold, setThreshold] = useState(70000);
  const [direction, setDirection] = useState<"above" | "below">("above");

  const loadAlerts = async () => {
    const resp = await api.get<Alert[]>("/alerts/");
    setAlerts(resp.data);
  };

  const createAlert = async () => {
    await api.post("/alerts/", {
      asset,
      currency: "USD",
      threshold_price: threshold,
      direction,
    });
    await loadAlerts();
  };

  const deleteAlert = async (id: number) => {
    await api.delete(`/alerts/${id}`);
    await loadAlerts();
  };

  useEffect(() => {
    loadAlerts();
  }, []);

  return (
    <div className="page">
      <Card title="Create Price Alert" subtitle="Persisted in the backend database">
        <div className="form-row">
          <label>
            Asset
            <input value={asset} onChange={(e) => setAsset(e.target.value)} />
          </label>
          <label>
            Threshold
            <input
              type="number"
              value={threshold}
              onChange={(e) => setThreshold(Number(e.target.value))}
            />
          </label>
          <label>
            Direction
            <select value={direction} onChange={(e) => setDirection(e.target.value as any)}>
              <option value="above">Above</option>
              <option value="below">Below</option>
            </select>
          </label>
          <button onClick={createAlert}>Save Alert</button>
        </div>
      </Card>
      <Card title="Your Alerts">
        {alerts.length === 0 && <p>No alerts yet.</p>}
        <ul className="alert-list">
          {alerts.map((a) => (
            <li key={a.id} className={a.is_triggered ? "alert-triggered" : ""}>
              <span>
                {a.asset} {a.direction} ${a.threshold_price}
              </span>
              <button onClick={() => deleteAlert(a.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
};

export default Alerts;
