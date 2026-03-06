import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

const SplitText = ({
  text,
  className,
  delay = 50,
  duration = 0.6,
  ease = "power3.out",
  from = { opacity: 0, y: 20 },
  to = { opacity: 1, y: 0 },
  onComplete,
}) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const chars = containerRef.current.querySelectorAll("span");

    gsap.fromTo(
      chars,
      { ...from },
      {
        ...to,
        ease,
        duration,
        stagger: delay / 1000,
        onComplete,
      },
    );
  }, [text, delay, duration, ease, from, to, onComplete]);

  return (
    <p ref={containerRef} className={className}>
      {text.split("").map((char, i) => (
        <span key={i} style={{ display: "inline-block", whiteSpace: "pre" }}>
          {char}
        </span>
      ))}
    </p>
  );
};

export default SplitText;
