export default function Bird({ x, y }) {
  return (
    <img
      src="/assets/bird.png"
      className="bird"
      style={{ left: x, top: y }}
      alt="bird"
    />
  );
}
