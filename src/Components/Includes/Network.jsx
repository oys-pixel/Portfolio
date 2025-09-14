import React, { useEffect, useState } from "react";

function Network({ children }) {
  const [online, setOnline] = useState(navigator.onLine);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const handleOnline = () => {
      setOnline(true);
    };
    const handleOffline = () => {
      setOnline(false);
    };
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);
  if (!online) {
    return (
      <div className={`offline ${active ? "active" : ""}`}>
        <p>
          Y<span>O</span>U A<span>R</span>E
        </p>
        <p>
          <button
            className="power-button"
            onClick={() => setActive((prev) => !prev)}
          >
            <picture
              className={`power-line ${active ? "centered" : ""}`}
            ></picture>
            <picture className="power-circle"></picture>
          </button>
          FF<span>L</span>INE
        </p>
      </div>
    );
  }
  return children;
}

export default Network;
