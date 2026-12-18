"use client";
import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";

const DhakaClock = () => {
  const [time, setTime] = useState("");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      timeZone: "Asia/Dhaka",
    });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const timer = setInterval(tick, 15000);
    return () => clearInterval(timer);
  }, []);
  return <span className="tabular-nums">Dhaka {time}</span>;
};

const Reveal = ({ children }: { children: React.ReactNode }) => {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={false}
      whileInView={reduced ? {} : { y: [12, 0] }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};
export { DhakaClock, Reveal };
