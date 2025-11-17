
import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

interface Props {
  title: string;
  data: { fetched_at: string; price: number }[];
}

const ChartCard: React.FC<Props> = ({ title, data }) => {
  return (
    <section className="card">
      <header className="card-header">
        <h2>{title}</h2>
      </header>
      <div className="card-body chart-container">
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={data}>
            <XAxis dataKey="fetched_at" hide />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="price" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};

export default ChartCard;
