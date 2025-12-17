import React, { useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa";
import "./App.css";

export default function Task() {
  const [leftItems, setLeftItems] = useState([
    { id: 1, label: "HTML", checked: false },
    { id: 2, label: "CSS", checked: false },
    { id: 3, label: "JavaScript", checked: false },
  ]);

  const [rightItems, setRightItems] = useState([
    { id: 4, label: "React", checked: false },
    { id: 5, label: "TailWind", checked: false },
    { id: 6, label: "Node.Js", checked: false },
  ]);


  const toggleCheck = (id, items, setItems) => {
    setItems(
      items.map(item =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };


  const moveItems = (from, setFrom, to, setTo) => {
    const selected = from.filter(i => i.checked);
    if (!selected.length) return;

    setTo([...to, ...selected.map(i => ({ ...i, checked: false }))]);
    setFrom(from.filter(i => !i.checked));
  };

  return (
    <div className="container">

    
      <div className="box">
        <h3>Left Box</h3>
        {leftItems.map(item => (
          <label key={item.id} className="item">
            <input
              type="checkbox"
              checked={item.checked}
              onChange={() => toggleCheck(item.id, leftItems, setLeftItems)}
            />
            {item.label}
          </label>
        ))}
      </div>


      <div className="buttons">
        <button onClick={() => moveItems(leftItems, setLeftItems, rightItems, setRightItems)}><FaArrowRight /></button>
        <button onClick={() => moveItems(rightItems, setRightItems, leftItems, setLeftItems)}><FaArrowLeft /></button>
      </div>


      <div className="box">
        <h3>Right Box</h3>
        {rightItems.map(item => (
          <label key={item.id} className="item">
            <input
              type="checkbox"
              checked={item.checked}
              onChange={() => toggleCheck(item.id, rightItems, setRightItems)}
            />
            {item.label}
          </label>
        ))}
      </div>

    </div>
  );
}
