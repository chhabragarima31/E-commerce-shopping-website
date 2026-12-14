import { useEffect, useRef } from "react";

/* Floating sparkle background */
export default function Sparkles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let width;
    let height;
    let particles;
    let frame;

    const resizeCanvas = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = document.documentElement.scrollHeight;
    };

    const createParticles = () => {
      particles = Array.from({ length: 60 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.8 + 0.5,
        speed: Math.random() * 0.3 + 0.05,
        opacity: Math.random() * 0.6 + 0.2,
        drift: (Math.random() - 0.5) * 0.3
      }));
    };

    const drawSparkles = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach(particle => {
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(199,160,90,${particle.opacity})`;
        ctx.fill();

        particle.y -= particle.speed;
        particle.x += particle.drift;

        if (particle.y < -5) {
          particle.y = height + 5;
          particle.x = Math.random() * width;
        }
      });

      frame = requestAnimationFrame(drawSparkles);
    };

    resizeCanvas();
    createParticles();
    drawSparkles();

    window.addEventListener("resize", resizeCanvas);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return <canvas id="sparkle-canvas" ref={canvasRef}></canvas>;
}
