import { useEffect, useState } from "react";

function wasWelcomed() {
  try {
    return sessionStorage.getItem("lumora_welcomed") === "1";
  } catch (error) {
    return false;
  }
}

/* Welcome / loading screen (shown once per session) */
export default function Loader() {
  const [phase, setPhase] = useState(() => (wasWelcomed() ? "gone" : "show"));

  useEffect(() => {
    if (phase === "gone") return undefined;

    try {
      sessionStorage.setItem("lumora_welcomed", "1");
    } catch (error) {}

    document.body.style.overflow = "hidden";

    const hideTimer = setTimeout(() => {
      setPhase("hide");
      document.body.style.overflow = "";
    }, 2600);

    const removeTimer = setTimeout(() => setPhase("gone"), 2600 + 900);

    return () => {
      clearTimeout(hideTimer);
      clearTimeout(removeTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      className={"loader" + (phase === "hide" ? " hide" : "")}
      id="loader"
      aria-hidden="true"
    >
      <div className="loader-sparkles">
        <span>✦</span><span>✧</span><span>✦</span><span>✧</span>
        <span>✦</span><span>✧</span><span>✦</span>
      </div>

      <div className="loader-inner">
        <h1 className="loader-logo">LUM<span>O</span>RA</h1>
        <p className="loader-welcome">Welcome to your style moment ✨</p>
        <div className="loader-bar"><div className="loader-fill"></div></div>
        <p className="loader-sub">Styling your experience...</p>
      </div>
    </div>
  );
}
