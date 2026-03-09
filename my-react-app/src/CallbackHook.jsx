import React, { useState, useCallback } from "react";
import CallbackChild from "./CallbackChild";
import "./Callback.css";

export default function CallbackHook() {

  const [number, setNumber] = useState(0);
  const [dark, setDark] = useState(false);

  const getItems = useCallback(() => {
    return [number, number + 1, number + 2, number + 3];
  }, [number]);

  return (
    <div className={dark ? "container dark" : "container"}>

      <h1 className="title"></h1>

      <div className="input-box">
        <label>Enter Number</label>
        <input
          type="number"
          value={number}
          onChange={(e) => setNumber(parseInt(e.target.value))}
        />
      </div>

      <button className="theme-btn" onClick={() => setDark(!dark)}>
        Toggle Theme
      </button>

      <CallbackChild getItems={getItems} />

    </div>
  );
}