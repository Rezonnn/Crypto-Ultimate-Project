
import React, { useState } from "react";
import Card from "../components/Card";

const Settings: React.FC = () => {
  const [apiKey, setApiKey] = useState("");

  return (
    <div className="page">
      <Card title="Settings" subtitle="This is a placeholder for future expansion">
        <p>
          Here you could configure alert channels, advanced analytics parameters, or plug in a third-party
          API key.
        </p>
        <label>
          Example API key
          <input value={apiKey} onChange={(e) => setApiKey(e.target.value)} />
        </label>
      </Card>
    </div>
  );
};

export default Settings;
