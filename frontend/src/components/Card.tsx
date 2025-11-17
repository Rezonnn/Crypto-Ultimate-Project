
import React from "react";

const Card: React.FC<{ title: string; subtitle?: string; children?: React.ReactNode }> = ({
  title,
  subtitle,
  children,
}) => {
  return (
    <section className="card">
      <header className="card-header">
        <h2>{title}</h2>
        {subtitle && <p className="card-subtitle">{subtitle}</p>}
      </header>
      <div className="card-body">{children}</div>
    </section>
  );
};

export default Card;
