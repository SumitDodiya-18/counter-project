import React, { useState } from "react";
import "./Hero.css";

const Hero = () => {
  const [count, setCount] = useState(0);

  const increament = () => {
    setCount(count + 1);
  };

  const decreament = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="maincard">
      <div className="card">
        <div className="count">
          <h1>{count}</h1>
        </div>

        <div className="btns">
          <button className="cardbtn" onClick={decreament}>-</button>
          <button className="cardbtn" onClick={reset}>Reset</button>
          <button className="cardbtn" onClick={increament}>+</button>
        </div>
      </div>
    </div>
  );
};

export default Hero;