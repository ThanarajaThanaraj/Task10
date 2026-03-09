import React, { useState, useEffect } from "react";

export default function CallbackChild({ getItems }) {

  const [items, setItems] = useState([]);

  useEffect(() => {
    console.log("Updating Items...");
    setItems(getItems());
  }, [getItems]);

  return (
    <div className="items-container">
      <h2>Generated Numbers</h2>

      <div className="items-grid">
        {items.map((item) => (
          <div className="item-card" key={item}>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}