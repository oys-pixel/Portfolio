import React, { useState, useEffect } from "react";
import { IoArrowUpOutline } from "react-icons/io5";

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setVisible(window.scrollY > 200);
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      id="movetop"
      className="back-to-top"
      style={{ display: visible ? "flex" : "none" }}
      onClick={scrollToTop}
    >
      <IoArrowUpOutline />
    </button>
  );
}

export default BackToTop;
