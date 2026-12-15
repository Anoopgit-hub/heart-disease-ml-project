import React, { useState } from "react";

export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <div className="accordion-box">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="accordion-item">
            <button
              type="button"
              className={`accordion-header ${isOpen ? "open" : ""}`}
              onClick={() => toggle(idx)}
              aria-expanded={isOpen}
            >
              <span>{item.question}</span>
              <span className="accordion-chevron">{isOpen ? "▲" : "▼"}</span>
            </button>
            {isOpen && <div className="accordion-body">{item.answer}</div>}
          </div>
        );
      })}
    </div>
  );
}
