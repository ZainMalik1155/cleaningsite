import { useEffect } from "react";

const CursorSparkle = () => {
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (Math.random() > 0.85) {
        const sparkle = document.createElement("div");
        sparkle.className = "sparkle";
        sparkle.style.left = `${e.clientX + (Math.random() - 0.5) * 20}px`;
        sparkle.style.top = `${e.clientY + (Math.random() - 0.5) * 20}px`;
        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 600);
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return null;
};

export default CursorSparkle;
