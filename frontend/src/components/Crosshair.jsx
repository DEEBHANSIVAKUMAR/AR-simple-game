export default function Crosshair({ x, y }) {
  return (
    <div
      style={{
        position: "absolute",
        left: `${x - 20}px`,
        top: `${y - 20}px`,
        width: "40px",
        height: "40px",
        border: "3px solid #00ff00",
        borderRadius: "50%",
        boxShadow: "0 0 15px #00ff00",
        pointerEvents: "none",
        zIndex: 1000   // 🔥 VERY IMPORTANT
      }}
    >
      {/* horizontal line */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "5px",
          width: "30px",
          height: "2px",
          backgroundColor: "#00ff00",
          transform: "translateY(-50%)"
        }}
      />

      {/* vertical line */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "5px",
          width: "2px",
          height: "30px",
          backgroundColor: "#00ff00",
          transform: "translateX(-50%)"
        }}
      />
    </div>
  );
}
