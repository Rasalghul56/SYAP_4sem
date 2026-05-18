import React, { useState } from "react";
import { Button } from "./button";
import "./counter.css";

export const Counter: React.FC = () => {
  const [count, setCount] = useState<number>(0);

  const increase = () => {
    setCount(count + 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div>
      <h1>{count}</h1>

      <Button
        title="increase"
        onClick={increase}
        disabled={count >= 5}
      />

      <Button
        title="reset"
        onClick={reset}
        disabled={count === 0}
      />
    </div>
  );
};
