import { useState } from "react";
import "./styles/app.css";
import "./styles/buttons.css";

function App() {
  const [result, setResult] = useState<any>(null);

  const callApi = async () => {
    console.log("🟢 Frontend: button clicked");

    const res = await fetch("http://localhost:3000/test");
    const data = await res.json();

    console.log("🟢 Frontend: response received", data);
    setResult(data);
  };

  return (
    <div className="app-container">
      <h1 className="app-title">Microservice Log Test</h1>

      <button className="api-button" onClick={callApi}>
        Call API
      </button>

      {result && (
        <>
          <h2>Result from API Gateway</h2>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </>
      )}
    </div>
  );
}

export default App;
