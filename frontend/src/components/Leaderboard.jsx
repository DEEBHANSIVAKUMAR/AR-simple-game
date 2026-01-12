import { useEffect, useState } from "react";
import { getLeaderboard } from "../services/scoreService";

export default function Leaderboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    getLeaderboard().then(res => setData(res.data));
  }, []);

  return (
    <ul>
      {data.map((d, i) => (
        <li key={i}>{d.username} – {d.score}</li>
      ))}
    </ul>
  );
}
