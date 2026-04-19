import { useEffect, useState } from "react";
import { getHistory } from "../services/api";

export default function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    getHistory().then(setHistory);
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-3">Prediction History</h2>

      <table className="w-full border">
        <thead>
          <tr>
            <th>Date</th>
            <th>Score</th>
            <th>Region</th>
            <th>Risk</th>
          </tr>
        </thead>
        <tbody>
          {history.map((item) => (
            <tr key={item.id}>
              <td>{item.date}</td>
              <td>{item.fraudScore}%</td>
              <td>{item.region}</td>
              <td>{item.risk}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}