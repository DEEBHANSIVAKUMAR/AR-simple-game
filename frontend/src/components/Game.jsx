import { useEffect, useRef, useState } from "react";
import { getAim } from "../services/aiService";
import { saveScore } from "../services/scoreService";
import Bird from "./Bird";
import Crosshair from "./Crosshair";

export default function Game() {
  // 🎯 Aim state
  const [aim, setAim] = useState({ x: 300, y: 300 });

  // 🐦 Bird state (position + velocity)
  const [bird, setBird] = useState({
    x: 200,
    y: 200,
    vx: 2,   // horizontal speed (slow & smooth)
    vy: 1.5  // vertical speed
  });

  const [score, setScore] = useState(0);

  // 🔥 Aim smoothing
  const prevAim = useRef({ x: 300, y: 300 });
  const SMOOTHING = 8;

  // ================= AIM UPDATE (SMOOTH) =================
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const data = await getAim();

        const targetX = data.x * window.innerWidth;
        const targetY = data.y * window.innerHeight;

        const smoothX =
          prevAim.current.x +
          (targetX - prevAim.current.x) / SMOOTHING;

        const smoothY =
          prevAim.current.y +
          (targetY - prevAim.current.y) / SMOOTHING;

        prevAim.current = { x: smoothX, y: smoothY };
        setAim({ x: smoothX, y: smoothY });
      } catch (e) {
        console.log("Aim service not reachable");
      }
    }, 30);

    return () => clearInterval(interval);
  }, []);

  // ================= BIRD SMOOTH MOVEMENT =================
  useEffect(() => {
    const interval = setInterval(() => {
      setBird(prev => {
        let x = prev.x + prev.vx;
        let y = prev.y + prev.vy;
        let vx = prev.vx;
        let vy = prev.vy;

        // bounce from screen edges
        if (x <= 0 || x >= window.innerWidth - 60) vx = -vx;
        if (y <= 0 || y >= window.innerHeight - 60) vy = -vy;

        return { x, y, vx, vy };
      });
    }, 30); // smooth frame update

    return () => clearInterval(interval);
  }, []);

  // ================= COLLISION DETECTION =================
  useEffect(() => {
    const hit =
      Math.hypot(aim.x - bird.x, aim.y - bird.y) < 40;

    if (hit) {
      setScore(s => s + 1);

      // respawn bird with new smooth speed
      setBird({
        x: Math.random() * (window.innerWidth - 80),
        y: Math.random() * (window.innerHeight - 80),
        vx: (Math.random() * 1.5 + 1) * (Math.random() > 0.5 ? 1 : -1),
        vy: (Math.random() * 1.2 + 0.8) * (Math.random() > 0.5 ? 1 : -1)
      });
    }
  }, [aim, bird]);

  // ================= SAVE SCORE ON EXIT =================
  useEffect(() => {
    return () => {
      saveScore("Player1", score);
    };
  }, [score]);

  // ================= RENDER =================
  return (
    <div className="game-container">
      <Bird x={bird.x} y={bird.y} />
      <Crosshair x={aim.x} y={aim.y} />

      <div className="score">
        Score: {score}
      </div>
    </div>
  );
}
