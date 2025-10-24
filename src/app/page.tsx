"use client";
import { useEffect, useRef, useState } from "react";

export default function Home() {

  const zalupa = useRef<HTMLSpanElement>(null)
  const [count, setCount] = useState(0);
  const [count1, setCount1] = useState(count);

  const incrementCount1 = () => {
    setCount1((prev) => prev + 2);
  };

  useEffect(() => {
    setTimeout(() => {
      incrementCount1();
    }, 0);

    if(count > 10 && zalupa.current){
      zalupa.current.className = "visible"
    }
  }, [count]);

  return (
    <div>
      <h1>Счет {count}</h1>
      <h2>Count1 {count1}</h2>
      <button onClick={() => setCount((prev) => prev + 1)}>click</button>
      <span className="hidden text-4xl" ref={zalupa}>ZOV</span>
    </div>
  );
}
